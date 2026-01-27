import React from 'react'

function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <h2>Welcome to EMCD GUI</h2>
      <p>
        Electron Microscopy Circular Dichroism - G Optimization Calculator
      </p>
      
      <div className="features">
        <div className="feature">
          <div className="feature-icon">📁</div>
          <h3>Load Structure Files</h3>
          <p>Upload WIEN2K structure files (.struct) to analyze crystal structures</p>
        </div>
        <div className="feature">
          <div className="feature-icon">⚡</div>
          <h3>G Optimization</h3>
          <p>Calculate optimized G(hkl) vectors for EMCD experimentation</p>
        </div>
        <div className="feature">
          <div className="feature-icon">📊</div>
          <h3>Results Analysis</h3>
          <p>View Fourier components, extinction distances, and partial structure factors</p>
        </div>
        <div className="feature">
          <div className="feature-icon">💾</div>
          <h3>Export Data</h3>
          <p>Save your calculation results for further analysis</p>
        </div>
      </div>
      
      <div style={{ marginTop: '3rem' }}>
        <p style={{ marginBottom: '1rem', color: '#64748b' }}>
          Click the <strong>CALCULATIONS</strong> button below to get started
        </p>
        <div style={{ fontSize: '3rem' }}>👇</div>
      </div>
    </div>
  )
}

export default WelcomeScreen
