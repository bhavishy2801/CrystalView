/**
 * G-Optimization Calculator
 * 
 * Core EMCD (Electron Magnetic Circular Dichroism) calculations for
 * finding optimal G vectors in crystal structures.
 * Implementation matches Python G_Optimization_class.py exactly.
 * 
 * @module gOptimization
 */

import { calculateCrystalVolume, calculateDhkl } from './volumeDhkl'
import { calculateRelativisticWaveLength } from './temProperties'
import { calculateLobatoScatteringFactor } from './lobatoParameters'

// ============================================================================
// Complex Number Utilities
// ============================================================================

/**
 * Adds two complex numbers
 * @private
 */
function complexAdd(a, b) {
  return { real: a.real + b.real, imag: a.imag + b.imag }
}

/**
 * Multiplies two complex numbers
 * @private
 */
function complexMul(a, b) {
  return {
    real: a.real * b.real - a.imag * b.imag,
    imag: a.real * b.imag + a.imag * b.real
  }
}

/**
 * Calculates e^(i*theta) using Euler's formula
 * @private
 */
function complexExp(theta) {
  return { real: Math.cos(theta), imag: Math.sin(theta) }
}

/**
 * Calculates the absolute value (magnitude) of a complex number
 * @private
 */
function complexAbs(c) {
  return Math.sqrt(c.real ** 2 + c.imag ** 2)
}

/**
 * Multiplies a complex number by a scalar
 * @private
 */
function complexMulScalar(c, s) {
  return { real: c.real * s, imag: c.imag * s }
}

// ============================================================================
// G-Optimization Main Function
// ============================================================================

/**
 * Performs G-optimization calculation for EMCD analysis.
 * 
 * @param {Object} params - Calculation parameters
 * @param {string} params.latticeType - Crystal lattice type (e.g., 'Cubic', 'Hexagonal')
 * @param {number} params.anm - Lattice parameter a in meters
 * @param {number} params.bnm - Lattice parameter b in meters
 * @param {number} params.cnm - Lattice parameter c in meters
 * @param {number} params.alpha - Lattice angle α in degrees
 * @param {number} params.beta - Lattice angle β in degrees
 * @param {number} params.gamma - Lattice angle γ in degrees
 * @param {number} params.accelVoltage - Accelerating voltage in kV
 * @param {number} params.hRange - Range for Miller index h
 * @param {number} params.kRange - Range for Miller index k
 * @param {number} params.lRange - Range for Miller index l
 * @param {number} params.materialThickness - Material thickness in nm
 * @param {boolean} params.noThickness - Whether to skip thickness optimization
 * @param {Array} params.atoms - Array of atom objects with coordinates
 * @returns {Object} Results containing G vectors and optimization data
 */
export function performGOptimization(params) {
  const {
    latticeType,
    anm,
    bnm,
    cnm,
    alpha,
    beta,
    gamma,
    accelVoltage,
    hRange,
    kRange,
    lRange,
    materialThickness,
    noThickness,
    atoms,
  } = params

  // Calculate crystal volume and relativistic wavelength
  const crystalVolume = calculateCrystalVolume(anm, bnm, cnm, alpha, beta, gamma)
  const relativisticWaveLength = calculateRelativisticWaveLength(accelVoltage)
  
  // Vg Prefactor (from Kirkland book: electron unit converted to volt-angstrom)
  const vgPrefactor = (47.86e-20) / crystalVolume

  const results = []
  let maxPSF = 0
  let maxPSFData = { h: 0, k: 0, l: 0, psf: 0, extinctionDistance: 0 }

  // Iterate through all G(hkl) vectors
  for (let h = hRange; h >= -hRange; h--) {
    for (let k = kRange; k >= -kRange; k--) {
      for (let l = lRange; l >= -lRange; l--) {
        // Skip origin (0,0,0)
        if (h === 0 && k === 0 && l === 0) continue

        // Calculate g magnitude (reciprocal d-spacing)
        const gMagnitude = calculateDhkl(latticeType, h, k, l, anm, bnm, cnm, alpha, beta, gamma)

        // Calculate scattering factor and Fourier component
        let fScatt = { real: 0, imag: 0 }
        const magneticAtomsBasis = []

        for (const atom of atoms) {
          const Z = parseInt(atom.Z)
          const lobatoScatteringFactor = calculateLobatoScatteringFactor(Z, gMagnitude)

          for (const coord of atom.coordinates) {
            const x = coord.x
            const y = coord.y
            const z = coord.z

            // Structure factor phase: G·u = h*x + k*y + l*z
            const GU = h * x + k * y + l * z
            const expFactor = complexExp(2 * Math.PI * GU)
            fScatt = complexAdd(fScatt, complexMulScalar(expFactor, lobatoScatteringFactor))

            // Track magnetic atom coordinates
            if (atom.isMagnetic) {
              magneticAtomsBasis.push({
                x, y, z,
                spin: coord.spinUp ? 1 : (coord.spinDn ? -1 : 1)
              })
            }
          }
        }

        // Calculate crystal potential Vg
        const VG = complexMulScalar(fScatt, vgPrefactor)
        const VGReal = VG.real
        const VGImag = VG.imag
        const VGPhase = Math.atan2(VGImag, VGReal)
        const VGMagnitude = complexAbs(VG)

        // Calculate Partial Structure Factor (PSF) for magnetic atoms
        let PSF = { real: 0, imag: 0 }
        
        for (const magAtom of magneticAtomsBasis) {
          const magGU = h * magAtom.x + k * magAtom.y + l * magAtom.z
          // Note: using -i (negative imaginary) for the exponential
          const expTerm = complexExp(-(2 * Math.PI * magGU + VGPhase))
          PSF = complexAdd(PSF, complexMulScalar(expTerm, magAtom.spin))
        }

        const PSFReal = PSF.real
        const PSFAbs = Math.abs(PSFReal)

        // Calculate Extinction Distance
        const braggAngle = Math.asin((relativisticWaveLength * gMagnitude) / 2)
        const extNumerator = Math.PI * crystalVolume * Math.cos(braggAngle / 2)
        const extDenominator = relativisticWaveLength * complexAbs(fScatt)
        const extinctionDistance = extNumerator / extDenominator

        // Calculate EMCD optimized parameter
        let emcdOptimizedParameter = 0
        if (!noThickness && materialThickness > 0) {
          emcdOptimizedParameter = (
            (extinctionDistance / (Math.PI * cnm)) *
            (Math.sin((Math.PI * materialThickness) / extinctionDistance) ** 2) *
            PSFAbs
          )
        }

        // Store result (extinction distance converted to nm)
        const result = {
          h,
          k,
          l,
          Vg: VGMagnitude,
          phase: VGPhase,
          SF: PSFAbs,
          extinctionDistance: extinctionDistance / 1e-9,
          optimizedParameter: emcdOptimizedParameter
        }
        results.push(result)

        // Track maximum PSF
        if (PSFAbs > maxPSF) {
          maxPSF = PSFAbs
          maxPSFData = {
            h,
            k,
            l,
            psf: PSFAbs,
            extinctionDistance: extinctionDistance / 1e-9
          }
        }
      }
    }
  }

  return {
    results,
    maxPSFData,
    crystalVolume,
    relativisticWaveLength
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Sorts results array by a specific column.
 * 
 * @param {Array} results - Array of result objects
 * @param {string} column - Column name to sort by
 * @param {boolean} [ascending=true] - Sort direction
 * @returns {Array} Sorted results array
 */
export function sortResults(results, column, ascending = true) {
  const sorted = [...results].sort((a, b) => {
    const valA = a[column]
    const valB = b[column]
    return ascending ? valA - valB : valB - valA
  })
  return sorted
}

/**
 * Exports results to CSV format.
 * 
 * @param {Array} results - Array of result objects
 * @param {string} materialName - Material name for the header
 * @param {boolean} noThickness - Whether thickness optimization was skipped
 * @returns {string} CSV formatted string
 */
export function exportToCSV(results, materialName, noThickness) {
  let header = 'h,k,l,Vg(Volt),Phase,SF,Extinction Distance(nm)'
  if (!noThickness) {
    header += ',Optimized Parameter'
  }
  
  const rows = results.map(r => {
    let row = `${r.h},${r.k},${r.l},${r.Vg.toFixed(5)},${r.phase.toFixed(5)},${r.SF.toFixed(5)},${r.extinctionDistance.toFixed(5)}`
    if (!noThickness) {
      row += `,${r.optimizedParameter.toFixed(5)}`
    }
    return row
  })
  
  return header + '\n' + rows.join('\n')
}
