import React from 'react'

const features = [
  {
    icon: '📁',
    title: 'Load Structure Files',
    description: 'Upload WIEN2K structure files (.struct) to analyze crystal structures',
  },
  {
    icon: '⚡',
    title: 'G Optimization',
    description: 'Calculate optimized G(hkl) vectors for EMCD experimentation',
  },
  {
    icon: '📊',
    title: 'Results Analysis',
    description: 'Visualize graphs, extinction distances, and partial structure factors',
  },
  {
    icon: '💾',
    title: 'Export Data',
    description: 'Save your calculation results for further analysis',
  },
]

function WelcomeScreen({ onOpenCalculations }) {
  return (
    <div className="welcome-screen">
      <h2>
        Electron Magnetic Circular Dichroism - G Optimization Calculator
      </h2>

      <div className="features">
        {features.map((feature, index) => (
          <React.Fragment key={feature.title}>
            <div className="feature">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
            {index < features.length - 1 && (
              <div className="feature-arrow" aria-hidden="true">→</div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          className="btn btn-accent btn-lg w-auto"
          onClick={onOpenCalculations}
        >
          CALCULATE
        </button>
      </div>
    </div>
  )
}

export default WelcomeScreen
