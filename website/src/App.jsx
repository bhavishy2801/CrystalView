import React, { useState, useCallback } from 'react'
import Header from './components/Header'
import MainContent from './components/MainContent'
import GOptimizationModal from './components/GOptimizationModal'
import PlotModal from './components/PlotModal'

const defaultGOptFormData = {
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
}

const createDefaultGOptFormData = () => ({
  ...defaultGOptFormData,
  atoms: []
})

function App() {
  const [view, setView] = useState('home')
  const [gOptStep, setGOptStep] = useState(1)
  const [gOptFormData, setGOptFormData] = useState(createDefaultGOptFormData())
  const [structureData, setStructureData] = useState(null)
  const [results, setResults] = useState(null)

  const showGOptModal = view === 'gopt'
  const showPlot = view === 'plot'

  const currentView = view

  const handleOpenCalculations = useCallback(() => {
    setGOptStep(1)
    setGOptFormData(createDefaultGOptFormData())
    setStructureData(null)
    setResults(null)
    setView('gopt')
  }, [])

  const handleOpenPlot = useCallback(() => {
    setView('plot')
  }, [])

  const handleCloseGOpt = useCallback(() => {
    setView('results')
  }, [])

  const handleClosePlot = useCallback(() => {
    setView('results')
  }, [])

  const handleHome = useCallback(() => {
    setView('home')
    setGOptStep(1)
    setGOptFormData(createDefaultGOptFormData())
    setStructureData(null)
    setResults(null)
  }, [])

  const handleBack = useCallback(() => {
    if (view === 'plot' || view === 'results') {
      setView('gopt')
      setGOptStep(4)
      return
    }

    if (view === 'gopt') {
      if (gOptStep > 1) {
        setGOptStep(prev => prev - 1)
      } else {
        handleHome()
      }
    }
  }, [view, gOptStep, handleHome])

  const handleStepChange = useCallback((nextStep) => {
    setGOptStep(nextStep)
  }, [])

  const handleFormDataChange = useCallback((updater) => {
    setGOptFormData(prev => (typeof updater === 'function' ? updater(prev) : updater))
  }, [])

  const handleCalculationComplete = useCallback((calculatedResults) => {
    setResults(calculatedResults)
    setView('results')
  }, [])


  return (
    <div className="app-container">
      <Header
        onHome={handleHome}
        onBack={handleBack}
        canGoBack={currentView !== 'home'}
      />

      <div className="main-content">
        {showGOptModal ? (
          <GOptimizationModal
            onClose={handleCloseGOpt}
            structureData={structureData}
            setStructureData={setStructureData}
            currentStep={gOptStep}
            setCurrentStep={handleStepChange}
            formData={gOptFormData}
            setFormData={handleFormDataChange}
            onCalculationComplete={handleCalculationComplete}
          />
        ) : (
          <MainContent
            structureData={structureData}
            results={results}
            onOpenCalculations={handleOpenCalculations}
            onOpenPlot={handleOpenPlot}
          />
        )}
      </div>

      {showPlot && (
        <PlotModal
          results={results}
          onClose={handleClosePlot}
        />
      )}
    </div>
  )
}

export default App
