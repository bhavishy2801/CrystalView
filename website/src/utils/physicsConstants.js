/**
 * Physics Constants
 * 
 * Fundamental physical constants used in electron microscopy calculations.
 * Values match Python Physics_Constant.py implementation.
 * 
 * @module physicsConstants
 */

/**
 * Collection of fundamental physical constants
 * @constant {Object} Constants
 */
export const Constants = {
  /** Electron charge in coulombs */
  ELECTRON_CHARGE: 1.6e-19,
  /** Planck constant in joule·seconds */
  PLANK_CONSTANT: 6.64e-34,
  /** Mathematical constant π */
  PI: Math.PI,
  /** Speed of light in metres/second */
  VELOCITY_OF_LIGHT: 3e8,
  /** Bohr radius in meters */
  BOHR_RADIUS: 0.529e-10,
  /** Electron rest mass in kg */
  ELECTRON_REST_MASS: 9.1e-31,
  /** Boltzmann constant in joules/kelvin */
  BOLTZMAN_CONSTANT: 1.380649e-23,
  /** Bohr magneton in joules/tesla */
  BOHR_MAGNETON: 9.274009e-24,
  /** Reduced Planck constant (ℏ) in joule·seconds */
  H_CROSS: 1.054571800e-34,
  /** Vacuum permeability in henries/meter */
  VACUUM_PERMEABILITY: 4 * Math.PI * 1e-7,
  /** Vacuum permittivity in farads/meter */
  VACUUM_PERMITIVITY: 8.854187e-12,
  /** Rydberg constant in 1/meters */
  RYDBERG_CONSTANT: 1.0973731e-7,
  /** Avogadro's number in 1/mol */
  AVAGADRO_NUMBER: 6.0221e23,
  /** Coulomb constant (1/4πε₀) in N·m²/C² */
  COULOMB_CONSTANT_K: 9e9,
  /** Conversion factor: 1 radian to degrees */
  ONE_RADIAN_TO_DEGREE: 57.295779,
  /** Conversion factor: 1 degree to radians */
  ONE_DEGREE_TO_RADIAN: 0.0174532,
}
