import React, { useState } from 'react'
import Header from './components/Header'
import MainContent from './components/MainContent'
import GOptimizationModal from './components/GOptimizationModal'
import PlotModal from './components/PlotModal'

function App() {
  const [showGOptModal, setShowGOptModal] = useState(false)
  const [structureData, setStructureData] = useState(null)
  const [results, setResults] = useState(null)
  const [showPlot, setShowPlot] = useState(false)


  return (
    <div className="app-container">
      <Header />

      <div className="main-content">
        {showGOptModal ? (
          <GOptimizationModal
            onClose={() => setShowGOptModal(false)}
            structureData={structureData}
            setStructureData={setStructureData}
            setResults={setResults}
          />
        ) : (
          <MainContent
            structureData={structureData}
            results={results}
            onOpenCalculations={() => setShowGOptModal(true)}
            onOpenPlot={() => setShowPlot(true)}
          />
        )}
      </div>

      {showPlot && (
        <PlotModal
          results={results}
          onClose={() => setShowPlot(false)}
        />
      )}
    </div>
  )
}

export default App
