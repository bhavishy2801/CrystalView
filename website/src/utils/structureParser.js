/**
 * Structure File Parser
 * 
 * Parses WIEN2K structure files (.struct format) to extract
 * crystal structure information including lattice parameters,
 * atom positions, and symmetry data.
 * Implementation matches Python Load_structure_info.py.
 * 
 * @module structureParser
 */

/**
 * Parses a WIEN2K structure file content.
 * 
 * @param {string} fileContent - The raw content of the .struct file
 * @returns {Object} Parsed structure data containing:
 *   - materialName: Name of the material
 *   - latticeType: Crystal system type
 *   - inequivalentAtoms: Number of inequivalent atom types
 *   - latticeParameterAngleList: [a, b, c, alpha, beta, gamma] in nm and degrees
 *   - multiplicityList: Multiplicity for each atom type
 *   - atomNameList: Names of each atom type
 *   - atomZList: Atomic numbers
 *   - xCoordinateList, yCoordinateList, zCoordinateList: Fractional coordinates
 */
export function parseWIEN2KStructure(fileContent) {
  const lines = fileContent.split('\n')
  
  // Get Material Name from first line
  const materialName = lines[0].split(' ')[0].trim()
  
  // Find lattice type and inequivalent atoms
  let latticeType = ''
  let inequivalentAtoms = 0
  
  for (const line of lines) {
    if (line.includes('NONEQUIV')) {
      const parts = line.trim().split(/\s+/)
      latticeType = parts[0]
      // Find number in the line
      const numbers = line.match(/\d+/)
      if (numbers) {
        inequivalentAtoms = parseInt(numbers[0])
      }
      break
    }
  }
  
  // Find multiplicity list (MULT= values)
  const multList = []
  const multMatches = fileContent.match(/MULT=\s+(\d+)/g)
  if (multMatches) {
    for (const match of multMatches) {
      const num = match.match(/\d+/)
      if (num) {
        multList.push(parseInt(num[0]))
      }
    }
  }
  
  // Find atom names and Z numbers (NPT lines)
  const atomNameList = []
  const atomZList = []
  const nptLines = fileContent.match(/.*NPT.*/g)
  if (nptLines) {
    for (const line of nptLines) {
      const parts = line.trim().split(/\s+/).filter(p => p)
      if (parts.length > 0) {
        atomNameList.push(parts[0])
        atomZList.push(parseFloat(parts[parts.length - 1]))
      }
    }
  }
  
  // Get coordinates (X=, Y=, Z= values)
  const xCoordinateList = []
  const yCoordinateList = []
  const zCoordinateList = []
  
  const xMatches = fileContent.match(/X=[-+]?\d*\.?\d+/g)
  const yMatches = fileContent.match(/Y=[-+]?\d*\.?\d+/g)
  const zMatches = fileContent.match(/Z=[-+]?\d*\.?\d+/g)
  
  if (xMatches) {
    for (const match of xMatches) {
      xCoordinateList.push(parseFloat(match.split('=')[1]))
    }
  }
  if (yMatches) {
    for (const match of yMatches) {
      yCoordinateList.push(parseFloat(match.split('=')[1]))
    }
  }
  if (zMatches) {
    for (const match of zMatches) {
      zCoordinateList.push(parseFloat(match.split('=')[1]))
    }
  }
  
  // Find lattice parameters and angles
  let latticeParameterAngleList = [0.5, 0.5, 0.5, 90, 90, 90] // Default values
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('MODE OF CAL')) {
      if (i + 1 < lines.length) {
        const paramLine = lines[i + 1].trim().split(/\s+/).filter(p => p)
        if (paramLine.length >= 6) {
          // Convert bohr to angstrom and then to nanometer
          const bohrToNm = 0.529177 / 10
          latticeParameterAngleList = [
            parseFloat(paramLine[0]) * bohrToNm,
            parseFloat(paramLine[1]) * bohrToNm,
            parseFloat(paramLine[2]) * bohrToNm,
            parseFloat(paramLine[3]),
            parseFloat(paramLine[4]),
            parseFloat(paramLine[5])
          ]
        }
      }
      break
    }
  }
  
  return {
    materialName,
    latticeType,
    inequivalentAtoms,
    latticeParameterAngleList,
    multiplicityList: multList,
    atomNameList,
    atomZList,
    xCoordinateList,
    yCoordinateList,
    zCoordinateList
  }
}

/**
 * Validates parsed structure data for completeness and correctness.
 * 
 * @param {Object} data - Parsed structure data from parseWIEN2KStructure
 * @returns {Array<string>} Array of error messages (empty if valid)
 */
export function validateStructureData(data) {
  const errors = []
  
  if (!data.materialName) {
    errors.push('Material name is missing')
  }
  
  if (data.inequivalentAtoms <= 0) {
    errors.push('Invalid number of inequivalent atoms')
  }
  
  if (data.atomNameList.length === 0) {
    errors.push('No atoms found in structure file')
  }
  
  if (data.latticeParameterAngleList.some(v => v <= 0)) {
    errors.push('Invalid lattice parameters')
  }
  
  return errors
}
