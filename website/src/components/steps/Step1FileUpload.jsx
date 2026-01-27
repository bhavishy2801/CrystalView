import React, { useState, useRef } from 'react'

function Step1FileUpload({ onFileUpload }) {
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => {
    setDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file && file.name.endsWith('.struct')) {
      onFileUpload(file)
    } else {
      alert('Please upload a .struct file (WIEN2K format)')
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.name.endsWith('.struct')) {
        onFileUpload(file)
      } else {
        alert('Please upload a .struct file (WIEN2K format)')
      }
    }
  }

  return (
    <div>
      <h4 style={{ marginBottom: '1rem', color: '#1e40af' }}>
        Step 1: Upload Structure File
      </h4>
      <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        Upload a WIEN2K structure file (.struct) to begin the G-Optimization calculation.
      </p>

      <div
        className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <div className="upload-icon">📁</div>
        <h3>Drop your .struct file here</h3>
        <p>or click to browse</p>
        <p style={{ marginTop: '1rem', color: '#94a3b8' }}>
          Supported format: WIEN2K Structure Files (.struct)
        </p>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        accept=".struct"
        onChange={handleFileChange}
      />

      <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f1f5f9', borderRadius: '8px' }}>
        <h5 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>📝 Example Structure Files:</h5>
        <ul style={{ fontSize: '0.875rem', color: '#64748b', paddingLeft: '1.25rem', margin: 0 }}>
          <li>BaFe12O19.struct (Barium Ferrite)</li>
          <li>FeGe.struct (Iron Germanide)</li>
        </ul>
      </div>
    </div>
  )
}

export default Step1FileUpload
