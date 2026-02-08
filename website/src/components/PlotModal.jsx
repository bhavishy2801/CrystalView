import React from "react"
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

function PlotModal({ results, onClose }) {
  if (!results || !results.results) return null

  // 🔹 Extract reflection array
  const reflections = results.results

  // 🔹 Use lattice C parameter (nm)
  // If not available, default fallback
  const c = results.cnm ? results.cnm * 1e9 : 0.286

  // 🔹 Remove forbidden reflections & sort by SF
  const validG = reflections
    .filter(r => r.SF !== 0)
    .sort((a, b) => b.SF - a.SF)
    .slice(0, 4) // top 4 strongest

  // 🔹 Thickness range (0–200 nm)
  const thicknessRange = Array.from({ length: 200 }, (_, i) => i)

  // 🔹 Build plot dataset
  const data = thicknessRange.map(t => {
    let point = { thickness: t }

    validG.forEach(g => {
      const xi = g.extinctionDistance
      const sf = g.SF

      const value =
        (xi / (Math.PI * c)) *
        Math.pow(Math.sin(Math.PI * t / xi), 2) *
        sf

      point[`(${g.h},${g.k},${g.l})`] = value
    })

    return point
  })

  return (
    <div className="modal-overlay">
      <div
        className="modal"
        style={{
          width: "900px",
          maxWidth: "95%",
          height: "600px"
        }}
      >
        <div className="modal-header">
          <h3>📈 Thickness Dependence Plot</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body" style={{ height: "100%" }}>
          <ResponsiveContainer width="100%" height="90%">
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
              <Legend />

              {validG.map((g, index) => (
                <Line
                  key={index}
                  type="monotone"
                  dataKey={`(${g.h},${g.k},${g.l})`}
                  strokeWidth={3}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default PlotModal
