import React, { useState, useMemo, useCallback, useEffect, useRef } from "react"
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
  const thicknessInputRef = useRef(null)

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

  useEffect(() => {
    if (phase !== "input") return

    const focusTimer = window.setTimeout(() => {
      thicknessInputRef.current?.focus()
    }, 0)

    return () => window.clearTimeout(focusTimer)
  }, [phase])

  const handleThicknessChange = (event) => {
    const nextValue = event.target.value.replace(/[^0-9.]/g, "")
    const decimalParts = nextValue.split(".")
    const normalizedValue =
      decimalParts.length <= 2
        ? nextValue
        : `${decimalParts[0]}.${decimalParts.slice(1).join("")}`

    setThicknessMax(normalizedValue)
  }

  const handleNumPointsChange = (event) => {
    setNumPoints(event.target.value.replace(/\D/g, ""))
  }

  const updateNumericValueFromKeyboard = (event, currentValue, setValue, { allowDecimal = false } = {}) => {
    const { key, ctrlKey, metaKey } = event

    if (ctrlKey || metaKey) return
    if (key === "Tab" || key === "Enter" || key.startsWith("Arrow")) return

    if (key === "Backspace") {
      event.preventDefault()
      setValue(currentValue.slice(0, -1))
      return
    }

    if (key === "Delete") {
      event.preventDefault()
      setValue("")
      return
    }

    if (allowDecimal && key === ".") {
      if (currentValue.includes(".")) {
        event.preventDefault()
        return
      }

      event.preventDefault()
      setValue(currentValue ? `${currentValue}.` : "0.")
      return
    }

    if (/^\d$/.test(key)) {
      event.preventDefault()
      setValue(`${currentValue}${key}`)
      return
    }

    if (key.length === 1) {
      event.preventDefault()
    }
  }

  const handleThicknessKeyDown = (event) => {
    updateNumericValueFromKeyboard(event, thicknessMax, setThicknessMax, { allowDecimal: true })
  }

  const handleNumPointsKeyDown = (event) => {
    updateNumericValueFromKeyboard(event, numPoints, setNumPoints)
  }

  const handleThicknessPaste = (event) => {
    event.preventDefault()
    const pastedValue = event.clipboardData.getData("text").replace(/[^0-9.]/g, "")
    const decimalParts = pastedValue.split(".")
    const normalizedValue =
      decimalParts.length <= 2
        ? pastedValue
        : `${decimalParts[0]}.${decimalParts.slice(1).join("")}`

    setThicknessMax(normalizedValue)
  }

  const handleNumPointsPaste = (event) => {
    event.preventDefault()
    setNumPoints(event.clipboardData.getData("text").replace(/\D/g, ""))
  }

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

  // Auto-place the legend in the chart quadrant with the least data density.
  // Divides the plot into 4 quadrants (left/right × top/bottom) and picks the emptiest.
  const legendPosition = useMemo(() => {
    if (phase !== "plot" || !data.length || !selectedReflections.length) {
      return { verticalAlign: "bottom", align: "center" }
    }
    const keys = selectedReflections.map(g => `(${g.h},${g.k},${g.l})`)
    const halfIdx = Math.floor(data.length / 2)

    // Find Y max to define top/bottom halves
    let yMax = 0
    data.forEach(pt => keys.forEach(key => {
      const v = pt[key]
      if (v !== undefined && v > yMax) yMax = v
    }))
    const yMid = yMax / 2

    // Accumulate absolute values in each of 4 quadrants
    const sums = { tl: 0, tr: 0, bl: 0, br: 0 }
    data.forEach((pt, i) => {
      const side = i >= halfIdx ? "r" : "l"
      keys.forEach(key => {
        const v = pt[key] ?? 0
        const tier = v >= yMid ? "t" : "b"
        sums[tier + side] += Math.abs(v)
      })
    })

    // Pick the quadrant with the smallest sum (least data)
    const best = Object.entries(sums).reduce((a, b) => a[1] <= b[1] ? a : b)[0]
    return {
      verticalAlign: best[0] === "t" ? "top" : "bottom",
      align: best[1] === "r" ? "right" : "left",
    }
  }, [data, selectedReflections, phase])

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
                type="text"
                ref={thicknessInputRef}
                className="form-control"
                value={thicknessMax}
                onChange={handleThicknessChange}
                onKeyDown={handleThicknessKeyDown}
                onPaste={handleThicknessPaste}
                placeholder="e.g. 200"
                autoFocus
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
                type="text"
                className="form-control"
                value={numPoints}
                onChange={handleNumPointsChange}
                onKeyDown={handleNumPointsKeyDown}
                onPaste={handleNumPointsPaste}
                placeholder={`1 – ${uniqueExtValues.length}`}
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
                verticalAlign={legendPosition.verticalAlign}
                align={legendPosition.align}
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
