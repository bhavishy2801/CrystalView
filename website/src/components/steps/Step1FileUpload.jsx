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
      <h4 style={{ marginBottom: '0.5rem', color: '#1e40af', fontSize: '1.1rem' }}>
        Step 1: Upload Structure File
      </h4>
      <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '1rem' }}>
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
      </div>

      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        accept=".struct"
        onChange={handleFileChange}
      />
    </div>
  )
}

export default Step1FileUpload
