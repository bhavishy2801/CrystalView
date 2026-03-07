import React from 'react'

function Header() {
  return (
    <header className="header">
      <h1
        onClick={() => window.location.reload()}
        style={{ cursor: 'pointer' }}
      >
        {/* <span>🔬</span> */}
        EMCD - Electron Microscopy Circular Dichroism
      </h1>

      <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
        CrystalView
      </div>
    </header>
  )
}

export default Header
