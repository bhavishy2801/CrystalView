import React from 'react'

function Step4Coordinates({ atoms, onCoordChange }) {
  return (
    <div>
      <h4 style={{ marginBottom: '1rem', color: '#1e40af' }}>
        Step 4: Atomic Coordinates
      </h4>
      <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        Review and edit atomic coordinates. For magnetic atoms, specify spin orientation.
      </p>

      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        {atoms.map((atom, atomIndex) => (
          <div key={atomIndex} className="atom-config">
            <div className="atom-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>{atom.name}: Atom {atomIndex + 1}</span>
              {atom.isMagnetic && (
                <span style={{ 
                  background: '#10b981', 
                  color: 'white', 
                  padding: '0.125rem 0.5rem', 
                  borderRadius: '4px',
                  fontSize: '0.75rem'
                }}>
                  Magnetic
                </span>
              )}
            </div>
            
            {atom.coordinates.map((coord, coordIndex) => (
              <div key={coordIndex} className="coordinate-row">
                <span style={{ fontSize: '0.75rem', color: '#64748b', minWidth: '2rem' }}>
                  #{coordIndex + 1}
                </span>
                
                <span className="coordinate-label">x:</span>
                <input
                  type="number"
                  className="coordinate-input"
                  step="0.0001"
                  value={coord.x}
                  onChange={(e) => onCoordChange(atomIndex, coordIndex, 'x', parseFloat(e.target.value) || 0)}
                />
                
                <span className="coordinate-label">y:</span>
                <input
                  type="number"
                  className="coordinate-input"
                  step="0.0001"
                  value={coord.y}
                  onChange={(e) => onCoordChange(atomIndex, coordIndex, 'y', parseFloat(e.target.value) || 0)}
                />
                
                <span className="coordinate-label">z:</span>
                <input
                  type="number"
                  className="coordinate-input"
                  step="0.0001"
                  value={coord.z}
                  onChange={(e) => onCoordChange(atomIndex, coordIndex, 'z', parseFloat(e.target.value) || 0)}
                />
                
                {atom.isMagnetic && (
                  <>
                    <label className="form-check" style={{ marginLeft: '0.5rem' }}>
                      <input
                        type="checkbox"
                        checked={coord.spinUp}
                        onChange={(e) => {
                          onCoordChange(atomIndex, coordIndex, 'spinUp', e.target.checked)
                          if (e.target.checked) {
                            onCoordChange(atomIndex, coordIndex, 'spinDn', false)
                          }
                        }}
                      />
                      <span style={{ fontSize: '0.75rem', marginLeft: '0.25rem' }}>↑</span>
                    </label>
                    <label className="form-check">
                      <input
                        type="checkbox"
                        checked={coord.spinDn}
                        onChange={(e) => {
                          onCoordChange(atomIndex, coordIndex, 'spinDn', e.target.checked)
                          if (e.target.checked) {
                            onCoordChange(atomIndex, coordIndex, 'spinUp', false)
                          }
                        }}
                      />
                      <span style={{ fontSize: '0.75rem', marginLeft: '0.25rem' }}>↓</span>
                    </label>
                  </>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {atoms.length === 0 && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
          No atoms loaded. Please go back and upload a structure file.
        </div>
      )}
    </div>
  )
}

export default Step4Coordinates
