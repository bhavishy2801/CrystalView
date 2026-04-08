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

        // Default sort: SF > 0 ascending, SF === 0 rows at the bottom
        const defaultSortedResults = [...result.results].sort((a, b) => {
          if (a.SF === 0 && b.SF === 0) return 0
          if (a.SF === 0) return 1
          if (b.SF === 0) return -1
          return a.SF - b.SF
        })

        setResults({
          ...result,
          results: defaultSortedResults,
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
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', minHeight: '100vh' }}>

      {/* Steps indicator */}
      <div style={{ margin: '1.5rem 0', display: 'flex', gap: '10px' }}>
        {[1, 2, 3, 4].map(step => (
          <div
            key={step}
            style={{
              width: '35px',
              height: '35px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                currentStep === step
                  ? '#3b82f6'
                  : currentStep > step
                    ? '#16a34a'
                    : '#cbd5e1',
              color: 'white'
            }}
          >
            {currentStep > step ? '✓' : step}
          </div>
        ))}
      </div>

      {isCalculating ? (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <p>Calculating...</p>
        </div>
      ) : (
        renderStep()
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: '10px' }}>
        {currentStep > 1 && (
          <button
            className="btn btn-secondary"
            onClick={() => setCurrentStep(prev => prev - 1)}
          >
            Back
          </button>
        )}

        {currentStep < 4 && currentStep > 1 && (
          <button
            className="btn btn-success"
            onClick={() => setCurrentStep(prev => prev + 1)}
            disabled={!canGoNext()}
          >
            Next
          </button>
        )}

        {currentStep === 4 && (
          <button
            className="btn btn-success"
            onClick={handleCalculate}
          >
            Calculate
          </button>
        )}
      </div>
    </div>
  )
}

export default GOptimizationModal