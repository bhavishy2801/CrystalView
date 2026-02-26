/**
 * TEM Properties Calculator
 * 
 * Calculates transmission electron microscopy properties including
 * relativistic wavelength and related parameters.
 * Implementation matches Python Tem_properties.py exactly.
 * 
 * @module temProperties
 */

import { Constants } from './physicsConstants'

/**
 * Calculates the relativistic wavelength of an electron at a given accelerating voltage.
 * 
 * @param {number} voltageKV - Accelerating voltage in kilovolts
 * @returns {number} Relativistic wavelength in meters
 * 
 * @example
 * const wavelength = calculateRelativisticWaveLength(200) // 200 kV
 */
export function calculateRelativisticWaveLength(voltageKV) {
  const voltage = voltageKV * 1000 // Convert to volts
  
  // Physical constants (matching Python implementation exactly)
  const h = 6.63e-34   // Planck constant
  const e = 1.6e-19    // Electron charge
  const mo = 9.1e-31   // Electron mass
  const c = 3e8        // Speed of light

  const numerator = h * c
  const denominator = (e * voltage) * ((e * voltage) + (2 * mo * (c ** 2)))
  
  return numerator / Math.sqrt(denominator)
}

/**
 * Calculates the relativistic factor (γ) for an electron at a given voltage.
 * 
 * @param {number} voltageKV - Accelerating voltage in kilovolts
 * @returns {number} Relativistic factor (dimensionless)
 */
export function calculateRelativisticFactor(voltageKV) {
  const voltage = voltageKV * 1000
  const e = 1.6e-19
  const mo = 9.1e-31
  const c = 3e8
  const moc2 = mo * (c ** 2)
  const ev = voltage * e
  
  return 1 + (ev / moc2)
}

/**
 * Calculates the wave vector magnitude (k) for an electron.
 * 
 * @param {number} voltageKV - Accelerating voltage in kilovolts
 * @returns {number} Wave vector magnitude in 1/meters
 */
export function calculateKWaveVector(voltageKV) {
  return (2 * Math.PI) / calculateRelativisticWaveLength(voltageKV)
}
