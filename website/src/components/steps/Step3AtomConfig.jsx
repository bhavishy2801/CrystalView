import React from 'react'

function Step3AtomConfig({ atoms, onAtomChange }) {
  return (
    <div>
      <h4 style={{ marginBottom: '1rem', color: '#1e40af' }}>
        Step 3: Atom Configuration
      </h4>
      <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        Configure each atom's properties. Mark magnetic atoms to include them in the partial structure factor calculation.
      </p>

      {atoms.map((atom, index) => (
        <div key={index} className="atom-config">
          <div className="atom-header">
            Atom {index + 1}
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '0.75rem', alignItems: 'center' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: '#64748b' }}>Name</label>
              <input
                type="text"
                className="form-control"
                value={atom.name}
                onChange={(e) => onAtomChange(index, 'name', e.target.value)}
              />
            </div>
            
            <div>
              <label style={{ fontSize: '0.75rem', color: '#64748b' }}>Z (Atomic Number)</label>
              <input
                type="number"
                className="form-control"
                value={atom.Z}
                min="1"
                max="118"
                onChange={(e) => onAtomChange(index, 'Z', parseFloat(e.target.value) || 1)}
              />
            </div>
            
            <div>
              <label style={{ fontSize: '0.75rem', color: '#64748b' }}>Multiplicity</label>
              <input
                type="number"
                className="form-control"
                value={atom.multiplicity}
                min="1"
                onChange={(e) => onAtomChange(index, 'multiplicity', parseInt(e.target.value) || 1)}
              />
            </div>
            
            <div style={{ paddingTop: '1rem' }}>
              <label className="form-check">
                <input
                  type="checkbox"
                  checked={atom.isMagnetic}
                  onChange={(e) => onAtomChange(index, 'isMagnetic', e.target.checked)}
                />
                <span style={{ marginLeft: '0.5rem', fontSize: '0.875rem' }}>Magnetic?</span>
              </label>
            </div>
          </div>
        </div>
      ))}

      {atoms.length === 0 && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
          No atoms loaded. Please go back and upload a structure file.
        </div>
      )}
    </div>
  )
}

export default Step3AtomConfig
