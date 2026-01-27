import React from 'react'
import FileTree from './FileTree'
import ResultsGrid from './ResultsGrid'
import WelcomeScreen from './WelcomeScreen'

function MainContent({ leftPanelCollapsed, structureData, results }) {
  return (
    <div className="split-container">
      <div className={`left-panel ${leftPanelCollapsed ? 'collapsed' : ''}`}>
        <FileTree />
      </div>
      <div className="right-panel">
        {results ? (
          <ResultsGrid results={results} structureData={structureData} />
        ) : (
          <WelcomeScreen />
        )}
      </div>
    </div>
  )
}

export default MainContent
