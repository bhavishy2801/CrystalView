import React from 'react'
import ResultsGrid from './ResultsGrid'
import WelcomeScreen from './WelcomeScreen'

function MainContent({ onOpenCalculations, structureData, results, onOpenPlot }) {
  return (
    <div className="split-container">
      <div className="right-panel">
        {results ? (
          <ResultsGrid results={results} structureData={structureData} onOpenPlot={onOpenPlot}/>
        ) : (
          <WelcomeScreen onOpenCalculations={onOpenCalculations} />
        )}
      </div>
    </div>
  )
}

export default MainContent
