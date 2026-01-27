import React, { useState, useCallback } from 'react'
import { parseWIEN2KStructure } from '../utils/structureParser'
import { performGOptimization } from '../utils/gOptimization'
import Step1FileUpload from './steps/Step1FileUpload'
import Step2Parameters from './steps/Step2Parameters'
import Step3AtomConfig from './steps/Step3AtomConfig'
import Step4Coordinates from './steps/Step4Coordinates'

function GOptimizationModal({ onClose, structureData, setStructureData, setResults }) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isCalculating, setIsCalculating] = useState(false)
  
  // Form state
  const [formData, setFormData] = useState({
    materialTitle: '',
    latticeType: 'Cubic',
    latticeA: 0.5,
    latticeB: 0.5,
    latticeC: 0.5,
    alpha: 90,
    beta: 90,
    gamma: 90,
    inequivAtoms: 1,
    accelVoltage: 200,
    hRange: 3,
    kRange: 3,
    lRange: 3,
    materialThickness: 0,
    noThickness: true,
    atoms: []
  })

  // Handle file upload
  const handleFileUpload = useCallback((file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target.result
        const parsed = parseWIEN2KStructure(content)
        
        setStructureData(parsed)
        
        // Update form with parsed data
        setFormData(prev => ({
          ...prev,
          materialTitle: parsed.materialName,
          latticeA: parsed.latticeParameterAngleList[0],
          latticeB: parsed.latticeParameterAngleList[1],
          latticeC: parsed.latticeParameterAngleList[2],
          alpha: parsed.latticeParameterAngleList[3],
          beta: parsed.latticeParameterAngleList[4],
          gamma: parsed.latticeParameterAngleList[5],
          inequivAtoms: parsed.inequivalentAtoms,
          atoms: parsed.atomNameList.map((name, i) => ({
            name,
            Z: parsed.atomZList[i] || 26,
            multiplicity: parsed.multiplicityList[i] || 1,
            isMagnetic: false,
            coordinates: []
          }))
        }))
        
        // Build initial coordinates
        let coordIndex = 0
        const updatedAtoms = parsed.atomNameList.map((name, atomIdx) => {
          const mult = parsed.multiplicityList[atomIdx] || 1
          const coords = []
          for (let m = 0; m < mult; m++) {
            coords.push({
              x: parsed.xCoordinateList[coordIndex] || 0,
              y: parsed.yCoordinateList[coordIndex] || 0,
              z: parsed.zCoordinateList[coordIndex] || 0,
              spinUp: false,
              spinDn: false
            })
            coordIndex++
          }
          return {
            name,
            Z: parsed.atomZList[atomIdx] || 26,
            multiplicity: mult,
            isMagnetic: false,
            coordinates: coords
          }
        })
        
        setFormData(prev => ({ ...prev, atoms: updatedAtoms }))
        setCurrentStep(2)
      } catch (error) {
        alert('Error parsing structure file: ' + error.message)
      }
    }
    reader.readAsText(file)
  }, [setStructureData])

  // Handle parameter changes
  const handleParamChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Handle atom configuration changes
  const handleAtomChange = (atomIndex, field, value) => {
    setFormData(prev => {
      const newAtoms = [...prev.atoms]
      newAtoms[atomIndex] = { ...newAtoms[atomIndex], [field]: value }
      
      // If multiplicity changed, update coordinates
      if (field === 'multiplicity') {
        const newMult = parseInt(value) || 1
        const currentCoords = newAtoms[atomIndex].coordinates
        if (newMult > currentCoords.length) {
          // Add more coordinates
          for (let i = currentCoords.length; i < newMult; i++) {
            currentCoords.push({ x: 0, y: 0, z: 0, spinUp: false, spinDn: false })
          }
        } else if (newMult < currentCoords.length) {
          // Remove coordinates
          newAtoms[atomIndex].coordinates = currentCoords.slice(0, newMult)
        }
      }
      
      return { ...prev, atoms: newAtoms }
    })
  }

  // Handle coordinate changes
  const handleCoordChange = (atomIndex, coordIndex, field, value) => {
    setFormData(prev => {
      const newAtoms = [...prev.atoms]
      const newCoords = [...newAtoms[atomIndex].coordinates]
      newCoords[coordIndex] = { ...newCoords[coordIndex], [field]: value }
      newAtoms[atomIndex] = { ...newAtoms[atomIndex], coordinates: newCoords }
      return { ...prev, atoms: newAtoms }
    })
  }

  // Perform calculation
  const handleCalculate = () => {
    setIsCalculating(true)
    
    setTimeout(() => {
      try {
        const result = performGOptimization({
          latticeType: formData.latticeType,
          anm: formData.latticeA * 1e-9,  // Convert nm to m
          bnm: formData.latticeB * 1e-9,
          cnm: formData.latticeC * 1e-9,
          alpha: formData.alpha,
          beta: formData.beta,
          gamma: formData.gamma,
          accelVoltage: formData.accelVoltage,
          hRange: formData.hRange,
          kRange: formData.kRange,
          lRange: formData.lRange,
          materialThickness: formData.materialThickness * 1e-9,
          noThickness: formData.noThickness,
          atoms: formData.atoms
        })
        
        setResults({
          ...result,
          materialTitle: formData.materialTitle,
          noThickness: formData.noThickness
        })
        
        setIsCalculating(false)
        onClose()
        
        // Show optimization result
        const { maxPSFData } = result
        alert(
          `Optimization Complete!\n\n` +
          `Optimum G(hkl): (${maxPSFData.h}, ${maxPSFData.k}, ${maxPSFData.l})\n` +
          `Max SF: ${maxPSFData.psf.toFixed(2)}\n` +
          `Extinction Distance: ${maxPSFData.extinctionDistance.toFixed(2)} nm`
        )
      } catch (error) {
        setIsCalculating(false)
        alert('Calculation error: ' + error.message)
      }
    }, 100)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1FileUpload onFileUpload={handleFileUpload} />
      case 2:
        return (
          <Step2Parameters 
            formData={formData} 
            onChange={handleParamChange} 
          />
        )
      case 3:
        return (
          <Step3AtomConfig 
            atoms={formData.atoms} 
            onAtomChange={handleAtomChange} 
          />
        )
      case 4:
        return (
          <Step4Coordinates 
            atoms={formData.atoms} 
            onCoordChange={handleCoordChange} 
          />
        )
      default:
        return null
    }
  }

  const canGoNext = () => {
    switch (currentStep) {
      case 1: return false // Must upload file
      case 2: return true
      case 3: return true
      case 4: return true
      default: return false
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ width: '600px', maxHeight: '80vh' }}>
        <div className="modal-header">
          <h3>⚡ G Optimization</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          {/* Steps indicator */}
          <div className="steps">
            {[1, 2, 3, 4].map(step => (
              <div 
                key={step}
                className={`step ${currentStep === step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}
              >
                {currentStep > step ? '✓' : step}
              </div>
            ))}
          </div>
          
          {isCalculating ? (
            <div className="loading">
              <div className="spinner"></div>
              <p style={{ marginLeft: '1rem' }}>Calculating...</p>
            </div>
          ) : (
            renderStep()
          )}
        </div>
        
        <div className="modal-footer">
          {currentStep > 1 && (
            <button 
              className="btn btn-secondary"
              onClick={() => setCurrentStep(prev => prev - 1)}
              style={{ background: '#64748b', color: 'white' }}
            >
              ← Back
            </button>
          )}
          
          <button className="btn btn-error" onClick={onClose}>
            ✕ Exit
          </button>
          
          {currentStep < 4 && currentStep > 1 && (
            <button 
              className="btn btn-success"
              onClick={() => setCurrentStep(prev => prev + 1)}
              disabled={!canGoNext()}
            >
              Next →
            </button>
          )}
          
          {currentStep === 4 && (
            <button 
              className="btn btn-success"
              onClick={handleCalculate}
            >
              ⚡ Calculate
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default GOptimizationModal
