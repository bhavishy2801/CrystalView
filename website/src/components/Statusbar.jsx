import React from 'react'

function Statusbar({ onOpenCalculations }) {
  return (
    <div className="statusbar">
      <button className="btn btn-accent btn-lg" onClick={onOpenCalculations}>
        🔬 CALCULATIONS
      </button>
    </div>
  )
}

export default Statusbar
