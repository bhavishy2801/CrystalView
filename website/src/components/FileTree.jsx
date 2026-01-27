import React from 'react'

const exampleFiles = [
  { name: 'BaFe12O19.struct', type: 'struct' },
  { name: 'FeGe.struct', type: 'struct' },
]

function FileTree() {
  return (
    <div className="file-tree">
      <div className="file-tree-header">Example Structure Files</div>
      {exampleFiles.map((file, index) => (
        <div 
          key={index} 
          className="file-item"
          onClick={() => alert(`To load ${file.name}, use the CALCULATIONS button and upload the file.`)}
        >
          📄 {file.name}
        </div>
      ))}
    </div>
  )
}

export default FileTree
