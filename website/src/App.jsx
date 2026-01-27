import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import Statusbar from './components/Statusbar'
import GOptimizationModal from './components/GOptimizationModal'

function App() {
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false)
  const [showGOptModal, setShowGOptModal] = useState(false)
  const [structureData, setStructureData] = useState(null)
  const [results, setResults] = useState(null)

  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <Sidebar 
          onTogglePanel={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
          isPanelCollapsed={leftPanelCollapsed}
        />
        <MainContent 
          leftPanelCollapsed={leftPanelCollapsed}
          structureData={structureData}
          results={results}
        />
      </div>
      <Statusbar 
        onOpenCalculations={() => setShowGOptModal(true)}
      />
      
      {showGOptModal && (
        <GOptimizationModal
          onClose={() => setShowGOptModal(false)}
          structureData={structureData}
          setStructureData={setStructureData}
          setResults={setResults}
        />
      )}
    </div>
  )
}

export default App
