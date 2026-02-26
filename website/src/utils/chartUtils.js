/**
 * Chart Utilities
 * 
 * Provides utilities for chart rendering and export, including
 * canvas-based chart drawing for reliable PNG export.
 */

/**
 * Distinct color palette for plot lines
 * 20 visually distinct colors for differentiating multiple data series
 */
export const PLOT_COLORS = [
  "#e6194b", "#3cb44b", "#4363d8", "#f58231", "#911eb4",
  "#42d4f4", "#f032e6", "#bfef45", "#fabed4", "#469990",
  "#dcbeff", "#9A6324", "#800000", "#aaffc3", "#808000",
  "#000075", "#a9a9a9", "#e6beff", "#ffe119", "#000000"
]

/**
 * Draws a thickness dependence chart on a canvas
 * 
 * @param {Object} options - Chart configuration options
 * @param {Array} options.data - Array of data points with thickness and reflection values
 * @param {Array} options.reflections - Array of reflection objects with h, k, l, extinctionDistance, SF
 * @param {number} [options.width=1600] - Canvas width in pixels
 * @param {number} [options.height=1000] - Canvas height in pixels
 * @returns {HTMLCanvasElement} - The rendered canvas element
 */
export function drawThicknessChart({ data, reflections, width = 1600, height = 1000 }) {
  const pad = { top: 60, right: 40, bottom: 80, left: 90 }
  const plotW = width - pad.left - pad.right
  const plotH = height - pad.top - pad.bottom

  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")

  // White background
  ctx.fillStyle = "#ffffff"
  ctx.fillRect(0, 0, width, height)

  // Compute data bounds
  const xMin = 0
  const xMax = data[data.length - 1].thickness
  let yMin = 0
  let yMax = 0
  const keys = reflections.map(g => `(${g.h},${g.k},${g.l})`)
  
  data.forEach(pt => {
    keys.forEach(key => {
      const v = pt[key]
      if (v > yMax) yMax = v
      if (v < yMin) yMin = v
    })
  })
  yMax *= 1.1 // Add 10% headroom

  // Coordinate transformation functions
  const toX = (val) => pad.left + (val - xMin) / (xMax - xMin) * plotW
  const toY = (val) => pad.top + plotH - (val - yMin) / (yMax - yMin) * plotH

  // Draw grid lines
  drawGrid(ctx, pad, plotW, plotH)

  // Draw axes border
  ctx.strokeStyle = "#333333"
  ctx.lineWidth = 2
  ctx.strokeRect(pad.left, pad.top, plotW, plotH)

  // Draw tick labels
  drawAxisLabels(ctx, pad, plotW, plotH, xMin, xMax, yMin, yMax, toX, toY, width, height)

  // Draw chart title
  ctx.font = "bold 28px sans-serif"
  ctx.fillStyle = "#111111"
  ctx.textAlign = "center"
  ctx.fillText("Thickness Dependence Plot", width / 2, 36)

  // Draw data lines
  drawDataLines(ctx, data, reflections, toX, toY)

  // Draw legend
  drawLegend(ctx, reflections, pad, plotW)

  return canvas
}

/**
 * Draws grid lines on the chart
 * @private
 */
function drawGrid(ctx, pad, plotW, plotH) {
  ctx.strokeStyle = "#e0e0e0"
  ctx.lineWidth = 1
  
  const numGridX = 10
  const numGridY = 8
  
  for (let i = 0; i <= numGridX; i++) {
    const x = pad.left + (plotW / numGridX) * i
    ctx.beginPath()
    ctx.moveTo(x, pad.top)
    ctx.lineTo(x, pad.top + plotH)
    ctx.stroke()
  }
  
  for (let i = 0; i <= numGridY; i++) {
    const y = pad.top + (plotH / numGridY) * i
    ctx.beginPath()
    ctx.moveTo(pad.left, y)
    ctx.lineTo(pad.left + plotW, y)
    ctx.stroke()
  }
}

/**
 * Draws axis labels and tick marks
 * @private
 */
function drawAxisLabels(ctx, pad, plotW, plotH, xMin, xMax, yMin, yMax, toX, toY, canvasW, canvasH) {
  const numGridX = 10
  const numGridY = 8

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
}

/**
 * Draws data lines for each reflection
 * @private
 */
function drawDataLines(ctx, data, reflections, toX, toY) {
  reflections.forEach((g, idx) => {
    const key = `(${g.h},${g.k},${g.l})`
    const color = PLOT_COLORS[idx % PLOT_COLORS.length]
    
    ctx.strokeStyle = color
    ctx.lineWidth = 2.5
    ctx.beginPath()
    
    data.forEach((pt, i) => {
      const x = toX(pt.thickness)
      const y = toY(pt[key])
      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })
    
    ctx.stroke()
  })
}

/**
 * Draws the legend box
 * @private
 */
function drawLegend(ctx, reflections, pad, plotW) {
  const legendX = pad.left + plotW - 20
  const legendY = pad.top + 20
  const lineH = 28
  const legendW = 420
  const legendH = reflections.length * lineH + 16

  // Legend background
  ctx.fillStyle = "rgba(255,255,255,0.92)"
  ctx.fillRect(legendX - legendW, legendY, legendW, legendH)
  ctx.strokeStyle = "#cccccc"
  ctx.lineWidth = 1
  ctx.strokeRect(legendX - legendW, legendY, legendW, legendH)

  // Legend entries
  reflections.forEach((g, idx) => {
    const color = PLOT_COLORS[idx % PLOT_COLORS.length]
    const y = legendY + 20 + idx * lineH

    // Color line swatch
    ctx.strokeStyle = color
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(legendX - legendW + 12, y)
    ctx.lineTo(legendX - legendW + 42, y)
    ctx.stroke()

    // Label text
    ctx.fillStyle = "#222222"
    ctx.font = "18px sans-serif"
    ctx.textAlign = "left"
    ctx.fillText(
      `(${g.h},${g.k},${g.l})  ξ=${g.extinctionDistance.toFixed(2)} nm  SF=${g.SF.toFixed(4)}`,
      legendX - legendW + 50,
      y + 5
    )
  })
}
