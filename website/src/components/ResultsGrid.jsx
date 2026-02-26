import React, { useState, useMemo } from 'react'
import { sortResults, exportToCSV } from '../utils/gOptimization'

function ResultsGrid({ results, structureData, onOpenPlot }) {
  const [sortColumn, setSortColumn] = useState(null)
  const [sortAscending, setSortAscending] = useState(true)

  const sortedResults = useMemo(() => {
    if (!sortColumn) return results.results
    return sortResults(results.results, sortColumn, sortAscending)
  }, [results.results, sortColumn, sortAscending])

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortAscending(!sortAscending)
    } else {
      setSortColumn(column)
      setSortAscending(true)
    }
  }

  const handleSave = async () => {
    const csv = exportToCSV(sortedResults, results.materialTitle, results.noThickness)
    const blob = new Blob([csv], { type: 'text/csv' })
    const defaultName = `${results.materialTitle || 'results'}_g_optimization.csv`

    // Use File System Access API (Chromium / Electron) for "Save As" dialog
    if (window.showSaveFilePicker) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: defaultName,
          types: [{
            description: 'CSV Files',
            accept: { 'text/csv': ['.csv'] }
          }]
        })
        const writable = await handle.createWritable()
        await writable.write(blob)
        await writable.close()
      } catch (err) {
        if (err.name !== 'AbortError') console.error('Save failed:', err)
      }
    } else {
      // Fallback for browsers without File System Access API
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = defaultName
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  const { maxPSFData } = results
  console.log(results)


  return (
    <div>
      {/* Results Summary */}
      <div className="results-summary">
        <h3>⚡ G-Optimization Results: {results.materialTitle}</h3>
        <div className="stats">
          <div className="stat-item">
            <div className="stat-value">({maxPSFData.h}, {maxPSFData.k}, {maxPSFData.l})</div>
            <div className="stat-label">Optimum G(hkl)</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{maxPSFData.psf.toFixed(2)}</div>
            <div className="stat-label">Max Structure Factor</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{maxPSFData.extinctionDistance.toFixed(2)} nm</div>
            <div className="stat-label">Extinction Distance</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{sortedResults.length}</div>
            <div className="stat-label">Total G Vectors</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        <button className="btn btn-success" onClick={handleSave}>
          💾 Save Data
        </button>
        <button
          className="btn btn-primary"
          onClick={onOpenPlot}
        >
          📈 Plot Graph
        </button>

        <span style={{ fontSize: '0.875rem', color: '#64748b', alignSelf: 'center', marginLeft: '1rem' }}>
          💡 Click column headers to sort | Optimum thickness = Extinction distance / 2
        </span>
      </div>

      {/* Data Grid */}
      <div style={{ overflowX: 'auto', maxHeight: '500px', overflowY: 'auto' }}>
        <table className="data-grid">
          <thead>
            <tr>
              <th onClick={() => handleSort('h')}>
                h {sortColumn === 'h' && (sortAscending ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('k')}>
                k {sortColumn === 'k' && (sortAscending ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('l')}>
                l {sortColumn === 'l' && (sortAscending ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('Vg')}>
                Vg (Volt) {sortColumn === 'Vg' && (sortAscending ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('phase')}>
                Phase {sortColumn === 'phase' && (sortAscending ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('SF')}>
                SF {sortColumn === 'SF' && (sortAscending ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('extinctionDistance')}>
                Extinction Distance (nm) {sortColumn === 'extinctionDistance' && (sortAscending ? '↑' : '↓')}
              </th>
              {!results.noThickness && (
                <th onClick={() => handleSort('optimizedParameter')}>
                  Optimized Parameter {sortColumn === 'optimizedParameter' && (sortAscending ? '↑' : '↓')}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {sortedResults.map((row, index) => (
              <tr key={index}>
                <td>{row.h}</td>
                <td>{row.k}</td>
                <td>{row.l}</td>
                <td>{row.Vg.toFixed(5)}</td>
                <td>{row.phase.toFixed(5)}</td>
                <td>{row.SF.toFixed(5)}</td>
                <td>{row.extinctionDistance.toFixed(5)}</td>
                {!results.noThickness && (
                  <td>{row.optimizedParameter.toFixed(5)}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ResultsGrid
