import React from 'react'

function Sidebar({ onTogglePanel, isPanelCollapsed }) {
  return (
    <div className="sidebar">
      <button 
        className="sidebar-btn" 
        onClick={onTogglePanel}
        title={isPanelCollapsed ? "Show Panel" : "Hide Panel"}
      >
        {isPanelCollapsed ? '▶' : '◀'}
      </button>
    </div>
  )
}

export default Sidebar
