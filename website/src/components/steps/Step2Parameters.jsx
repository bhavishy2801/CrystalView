import React from 'react'

const latticeChoices = [
  'Cubic', 'Tetragonal', 'Hexagonal', 'Orthorhombic',
  'Rhombhohedral', 'Monoclinic', 'Triclinic'
]

const gVectorRange = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function Step2Parameters({ formData, onChange }) {
  return (
    <>
      <h4 style={{ marginBottom: '1rem', color: '#1e40af' }}>
        Step 2: Crystal & Beam Parameters
      </h4>
      <div className="step2-grid">
        {/* LEFT COLUMN */}
        <div>


          {/* Material Title */}
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={formData.materialTitle}
              onChange={(e) => onChange('materialTitle', e.target.value)}
            />
          </div>

          {/* Lattice Type */}
          <div className="form-group">
            <label className="form-label">Lattice Type</label>
            <select
              className="form-select"
              value={formData.latticeType}
              onChange={(e) => onChange('latticeType', e.target.value)}
            >
              {latticeChoices.map(choice => (
                <option key={choice} value={choice}>{choice}</option>
              ))}
            </select>
          </div>

          {/* Lattice Parameters */}
          <div className="form-group">
            <label className="form-label">Lattice Parameters (nm)</label>
            <div className="form-row">
              <input
                type="number"
                className="form-control"
                placeholder="a"
                step="0.0001"
                value={formData.latticeA}
                onChange={(e) => onChange('latticeA', parseFloat(e.target.value) || 0)}
              />
              <input
                type="number"
                className="form-control"
                placeholder="b"
                step="0.0001"
                value={formData.latticeB}
                onChange={(e) => onChange('latticeB', parseFloat(e.target.value) || 0)}
              />
              <input
                type="number"
                className="form-control"
                placeholder="c"
                step="0.0001"
                value={formData.latticeC}
                onChange={(e) => onChange('latticeC', parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>

          {/* Lattice Angles */}
          <div className="form-group">
            <label className="form-label">Lattice Angles (degrees)</label>
            <div className="form-row">
              <input
                type="number"
                className="form-control"
                placeholder="α"
                step="0.1"
                value={formData.alpha}
                onChange={(e) => onChange('alpha', parseFloat(e.target.value) || 90)}
              />
              <input
                type="number"
                className="form-control"
                placeholder="β"
                step="0.1"
                value={formData.beta}
                onChange={(e) => onChange('beta', parseFloat(e.target.value) || 90)}
              />
              <input
                type="number"
                className="form-control"
                placeholder="γ"
                step="0.1"
                value={formData.gamma}
                onChange={(e) => onChange('gamma', parseFloat(e.target.value) || 90)}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div>
          {/* Inequivalent Atoms */}
          <div className="form-group">
            <label className="form-label">Inequivalent Atoms</label>
            <input
              type="number"
              className="form-control"
              value={formData.inequivAtoms}
              min="1"
              readOnly
            />
          </div>

          {/* Acceleration Voltage */}
          <div className="form-group">
            <label className="form-label">Acceleration Voltage (kV)</label>
            <input
              type="number"
              className="form-control"
              min="1"
              step="1"
              value={formData.accelVoltage}
              onChange={(e) =>
                onChange('accelVoltage', Math.max(1, parseInt(e.target.value) || 1))
              }
            />
          </div>

          {/* G Vector Range */}
          <div className="form-group">
            <label className="form-label">G Vector Range (-G to G)</label>
            <div className="form-row">
              <select
                className="form-select"
                value={formData.hRange}
                onChange={(e) => onChange('hRange', parseInt(e.target.value))}
              >
                {gVectorRange.map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
              <select
                className="form-select"
                value={formData.kRange}
                onChange={(e) => onChange('kRange', parseInt(e.target.value))}
              >
                {gVectorRange.map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
              <select
                className="form-select"
                value={formData.lRange}
                onChange={(e) => onChange('lRange', parseInt(e.target.value))}
              >
                {gVectorRange.map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Material Thickness */}
          <div className="form-group">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label className="form-label">Material Thickness (nm)</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.materialThickness}
                  step="0.1"
                  disabled={formData.noThickness}
                  onChange={(e) => onChange('materialThickness', e.target.value)}
                />
              </div>
              <div className="form-check" style={{ marginTop: '1.5rem' }}>
                <input
                  type="checkbox"
                  id="noThickness"
                  checked={formData.noThickness}
                  onChange={(e) => onChange('noThickness', e.target.checked)}
                />
                <label htmlFor="noThickness" style={{ marginLeft: '0.5rem', fontSize: '0.875rem' }}>
                  Not Known
                </label>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default Step2Parameters