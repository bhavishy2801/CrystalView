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
import { PLOT_COLORS, drawThicknessChart } from "../utils/chartUtils"
import { saveAsPNG } from "../utils/fileSaver"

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

  // Save graph as PNG using modular chart drawing utility
  const handleSaveGraph = useCallback(async () => {
    if (!data.length || !selectedReflections.length) return

    const canvas = drawThicknessChart({
      data,
      reflections: selectedReflections,
      width: 1600,
      height: 1000
    })

    canvas.toBlob(async (pngBlob) => {
      await saveAsPNG(pngBlob, "thickness_plot.png")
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
            <h3>Plot Configuration</h3>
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
          width: "1200px",
          maxWidth: "98%",
          height: "950px"
        }}
      >
        <div className="modal-header">
          <h3>Thickness Dependence Plot</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body" style={{ height: "100%", padding: "1rem" }}>
          <ResponsiveContainer width="100%" height="98%">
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
                verticalAlign="bottom"
                align="center"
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
            Back
          </button>
          <button className="btn btn-success" onClick={handleSaveGraph}>
            Save Graph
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
