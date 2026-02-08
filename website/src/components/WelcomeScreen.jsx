import React from 'react'

function WelcomeScreen({onOpenCalculations}) {
  return (
    <div className="welcome-screen">
      <h2>
        Electron Microscopy Circular Dichroism - G Optimization Calculator
      </h2>
      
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

      <div className="flex justify-center">
        <button
          className="btn btn-accent btn-lg w-auto"
          onClick={onOpenCalculations}
        >
          🔬 CALCULATE
        </button>
      </div>
    </div>
  )
}

export default WelcomeScreen
