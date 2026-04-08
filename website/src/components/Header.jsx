import React from 'react'

function Header({ onHome, onBack, canGoBack }) {
  const handleTitleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onHome()
    }
  }

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-nav-actions">
          <button
            type="button"
            className="btn btn-secondary header-nav-btn header-icon-btn"
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Back"
            title="Back"
          >
            <span aria-hidden="true">&larr;</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary header-nav-btn header-icon-btn"
            onClick={onHome}
            aria-label="Home"
            title="Home"
          >
            <span aria-hidden="true">&#8962;</span>
          </button>
        </div>

        <h1
          className="header-title"
          onClick={onHome}
          onKeyDown={handleTitleKeyDown}
          role="button"
          tabIndex={0}
          aria-label="Go to home"
          title="Go to home"
        >
          EMCD - Electron Microscopy Circular Dichroism
        </h1>
      </div>

      <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
        CrystalView
      </div>
    </header>
  )
}

export default Header
