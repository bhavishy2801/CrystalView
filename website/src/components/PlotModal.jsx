import React, { useState, useMemo, useCallback } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"

// Distinct color palette for plot lines
const PLOT_COLORS = [
  "#e6194b", "#3cb44b", "#4363d8", "#f58231", "#911eb4",
  "#42d4f4", "#f032e6", "#bfef45", "#fabed4", "#469990",
  "#dcbeff", "#9A6324", "#800000", "#aaffc3", "#808000",
  "#000075", "#a9a9a9", "#e6beff", "#ffe119", "#000000"
]

function PlotModal({ results, onClose }) {
  const [phase, setPhase] = useState("input") // "input" or "plot"
  const [thicknessMax, setThicknessMax] = useState("")
  const [numPoints, setNumPoints] = useState("")
  const [errorMsg, setErrorMsg] = useState("")

  if (!results || !results.results) return null

  // Sort all non-forbidden reflections by extinction distance ascending
  const sortedByExtDist = useMemo(() => {
    return results.results
      .filter(r => r.SF !== 0)
      .sort((a, b) => a.extinctionDistance - b.extinctionDistance)
  }, [results.results])

  // Get unique extinction distance values (rounded to 5 decimals to avoid float issues)
  const uniqueExtValues = useMemo(() => {
    const seen = new Set()
    const unique = []
    for (const r of sortedByExtDist) {
      const key = r.extinctionDistance.toFixed(5)
      if (!seen.has(key)) {
        seen.add(key)
        unique.push(r) // first row with this extinction distance
      }
    }
    return unique
  }, [sortedByExtDist])

  const handlePlot = () => {
    setErrorMsg("")
    const tMax = parseFloat(thicknessMax)
    const k = parseInt(numPoints)

    if (isNaN(tMax) || tMax <= 0) {
      setErrorMsg("Please enter a valid positive thickness upper bound.")
      return
    }
    if (isNaN(k) || k <= 0) {
      setErrorMsg("Please enter a valid positive number of points to plot.")
      return
    }
    if (k > uniqueExtValues.length) {
      setErrorMsg(
        `Error: You requested ${k} points, but only ${uniqueExtValues.length} unique extinction distance values are available.`
      )
      return
    }

    setPhase("plot")
  }

  // The k selected reflections (first k unique extinction distances)
  const k = parseInt(numPoints) || 0
  const selectedReflections = uniqueExtValues.slice(0, k)

  // Lattice C parameter (nm)
  const c = results.cnm ? results.cnm * 1e9 : 0.286

  // Build plot data when in plot phase
  const tMax = parseFloat(thicknessMax) || 200
  const numDataPoints = 500 // smooth curve with 500 data points
  const step = tMax / numDataPoints

  const data = useMemo(() => {
    if (phase !== "plot") return []
    const thicknessRange = Array.from({ length: numDataPoints + 1 }, (_, i) => +(i * step).toFixed(4))

    return thicknessRange.map(t => {
      let point = { thickness: t }
      selectedReflections.forEach(g => {
        const xi = g.extinctionDistance
        const sf = g.SF
        const label = `(${g.h},${g.k},${g.l})`
        point[label] =
          (xi / (Math.PI * c)) *
          Math.pow(Math.sin(Math.PI * t / xi), 2) *
          sf
      })
      return point
    })
  }, [phase, selectedReflections, c, tMax])

  // Custom legend formatter to show vector, extinction distance, and SF
  const legendFormatter = (value) => {
    const g = selectedReflections.find(r => `(${r.h},${r.k},${r.l})` === value)
    if (g) {
      return `${value}  ξ=${g.extinctionDistance.toFixed(2)} nm  SF=${g.SF.toFixed(4)}`
    }
    return value
  }

  // Save graph as PNG with file picker dialog — draws chart directly on canvas
  const handleSaveGraph = useCallback(async () => {
    if (!data.length || !selectedReflections.length) return

    const canvasW = 1600
    const canvasH = 1000
    const pad = { top: 60, right: 40, bottom: 80, left: 90 }
    const plotW = canvasW - pad.left - pad.right
    const plotH = canvasH - pad.top - pad.bottom

    const canvas = document.createElement("canvas")
    canvas.width = canvasW
    canvas.height = canvasH
    const ctx = canvas.getContext("2d")

    // White background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvasW, canvasH)

    // Compute data bounds
    const xMin = 0
    const xMax = data[data.length - 1].thickness
    let yMin = 0
    let yMax = 0
    const keys = selectedReflections.map(g => `(${g.h},${g.k},${g.l})`)
    data.forEach(pt => {
      keys.forEach(key => {
        const v = pt[key]
        if (v > yMax) yMax = v
        if (v < yMin) yMin = v
      })
    })
    yMax *= 1.1 // add 10% headroom

    function toX(val) { return pad.left + (val - xMin) / (xMax - xMin) * plotW }
    function toY(val) { return pad.top + plotH - (val - yMin) / (yMax - yMin) * plotH }

    // Grid lines
    ctx.strokeStyle = "#e0e0e0"
    ctx.lineWidth = 1
    const numGridX = 10
    const numGridY = 8
    for (let i = 0; i <= numGridX; i++) {
      const x = pad.left + (plotW / numGridX) * i
      ctx.beginPath(); ctx.moveTo(x, pad.top); ctx.lineTo(x, pad.top + plotH); ctx.stroke()
    }
    for (let i = 0; i <= numGridY; i++) {
      const y = pad.top + (plotH / numGridY) * i
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + plotW, y); ctx.stroke()
    }

    // Axes border
    ctx.strokeStyle = "#333333"
    ctx.lineWidth = 2
    ctx.strokeRect(pad.left, pad.top, plotW, plotH)

    // X-axis tick labels
    ctx.fillStyle = "#333333"
    ctx.font = "22px sans-serif"
    ctx.textAlign = "center"
    for (let i = 0; i <= numGridX; i++) {
      const val = xMin + (xMax - xMin) / numGridX * i
      const x = toX(val)
      ctx.fillText(val.toFixed(0), x, pad.top + plotH + 30)
    }

    // Y-axis tick labels
    ctx.textAlign = "right"
    for (let i = 0; i <= numGridY; i++) {
      const val = yMin + (yMax - yMin) / numGridY * i
      const y = toY(val)
      ctx.fillText(val.toFixed(2), pad.left - 10, y + 6)
    }

    // Axis titles
    ctx.font = "bold 24px sans-serif"
    ctx.fillStyle = "#222222"
    ctx.textAlign = "center"
    ctx.fillText("Thickness (nm)", pad.left + plotW / 2, canvasH - 10)

    ctx.save()
    ctx.translate(22, pad.top + plotH / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.fillText("Thickness Fn × SF", 0, 0)
    ctx.restore()

    // Chart title
    ctx.font = "bold 28px sans-serif"
    ctx.fillStyle = "#111111"
    ctx.textAlign = "center"
    ctx.fillText("Thickness Dependence Plot", canvasW / 2, 36)

    // Draw data lines
    selectedReflections.forEach((g, idx) => {
      const key = `(${g.h},${g.k},${g.l})`
      const color = PLOT_COLORS[idx % PLOT_COLORS.length]
      ctx.strokeStyle = color
      ctx.lineWidth = 2.5
      ctx.beginPath()
      data.forEach((pt, i) => {
        const x = toX(pt.thickness)
        const y = toY(pt[key])
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.stroke()
    })

    // Legend (bottom-right area inside the plot)
    const legendX = pad.left + plotW - 20
    const legendY = pad.top + 20
    const lineH = 28
    const legendW = 420
    const legendH = selectedReflections.length * lineH + 16

    ctx.fillStyle = "rgba(255,255,255,0.92)"
    ctx.fillRect(legendX - legendW, legendY, legendW, legendH)
    ctx.strokeStyle = "#cccccc"
    ctx.lineWidth = 1
    ctx.strokeRect(legendX - legendW, legendY, legendW, legendH)

    selectedReflections.forEach((g, idx) => {
      const color = PLOT_COLORS[idx % PLOT_COLORS.length]
      const y = legendY + 20 + idx * lineH

      // Color line swatch
      ctx.strokeStyle = color
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(legendX - legendW + 12, y)
      ctx.lineTo(legendX - legendW + 42, y)
      ctx.stroke()

      // Label
      ctx.fillStyle = "#222222"
      ctx.font = "18px sans-serif"
      ctx.textAlign = "left"
      ctx.fillText(
        `(${g.h},${g.k},${g.l})  ξ=${g.extinctionDistance.toFixed(2)} nm  SF=${g.SF.toFixed(4)}`,
        legendX - legendW + 50,
        y + 5
      )
    })

    // Export to PNG blob and prompt save dialog
    canvas.toBlob(async (pngBlob) => {
      if (!pngBlob) return
      const defaultName = "thickness_plot.png"

      if (window.showSaveFilePicker) {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: defaultName,
            types: [{
              description: "PNG Images",
              accept: { "image/png": [".png"] }
            }]
          })
          const writable = await handle.createWritable()
          await writable.write(pngBlob)
          await writable.close()
        } catch (err) {
          if (err.name !== "AbortError") console.error("Save failed:", err)
        }
      } else {
        const a = document.createElement("a")
        a.href = URL.createObjectURL(pngBlob)
        a.download = defaultName
        a.click()
        URL.revokeObjectURL(a.href)
      }
    }, "image/png")
  }, [data, selectedReflections])

  // ---------- INPUT PHASE ----------
  if (phase === "input") {
    return (
      <div className="modal-overlay">
        <div
          className="modal"
          style={{ width: "480px", maxWidth: "95%" }}
        >
          <div className="modal-header">
            <h3>📈 Plot Configuration</h3>
            <button className="modal-close" onClick={onClose}>
              ✕
            </button>
          </div>

          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Thickness Upper Bound (nm)</label>
              <p style={{ fontSize: "0.8rem", color: "#64748b", marginBottom: "0.5rem" }}>
                Lower bound is 0. Enter the upper limit of the thickness range.
              </p>
              <input
                type="number"
                className="form-control"
                value={thicknessMax}
                onChange={e => setThicknessMax(e.target.value)}
                placeholder="e.g. 200"
                min="1"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Number of Points to Plot (k)</label>
              <p style={{ fontSize: "0.8rem", color: "#64748b", marginBottom: "0.5rem" }}>
                Data will be sorted by extinction distance (ascending). The first k unique
                extinction distance values and their corresponding vectors will be plotted.
                Available unique values: <strong>{uniqueExtValues.length}</strong>
              </p>
              <input
                type="number"
                className="form-control"
                value={numPoints}
                onChange={e => setNumPoints(e.target.value)}
                placeholder={`1 – ${uniqueExtValues.length}`}
                min="1"
                max={uniqueExtValues.length}
              />
            </div>

            {errorMsg && (
              <div style={{
                background: "#fef2f2",
                color: "#dc2626",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                fontSize: "0.875rem",
                marginTop: "0.5rem",
                border: "1px solid #fecaca"
              }}>
                {errorMsg}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handlePlot}>
              Plot Graph
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ---------- PLOT PHASE ----------
  return (
    <div className="modal-overlay">
      <div
        className="modal"
        style={{
          width: "1000px",
          maxWidth: "95%",
          height: "650px"
        }}
      >
        <div className="modal-header">
          <h3>📈 Thickness Dependence Plot</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body" style={{ height: "100%", padding: "1rem" }}>
          <ResponsiveContainer width="100%" height="88%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="thickness"
                label={{
                  value: "Thickness (nm)",
                  position: "insideBottomRight",
                  offset: -5
                }}
              />

              <YAxis
                label={{
                  value: "Thickness Fn × SF",
                  angle: -90,
                  position: "insideLeft",
                  offset: 10
                }}
              />

              <Tooltip />
              <Legend
                formatter={legendFormatter}
                wrapperStyle={{ fontSize: "0.75rem" }}
              />

              {selectedReflections.map((g, index) => (
                <Line
                  key={index}
                  type="monotone"
                  dataKey={`(${g.h},${g.k},${g.l})`}
                  stroke={PLOT_COLORS[index % PLOT_COLORS.length]}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="modal-footer">
          <button
            className="btn btn-secondary"
            onClick={() => setPhase("input")}
          >
            ← Back
          </button>
          <button className="btn btn-success" onClick={handleSaveGraph}>
            💾 Save Graph
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default PlotModal
