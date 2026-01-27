// G-Optimization Calculator - matching Python G_Optimization_class.py EXACTLY
// Core EMCD calculations

import { calculateCrystalVolume, calculateDhkl } from './volumeDhkl'
import { calculateRelativisticWaveLength } from './temProperties'
import { calculateLobatoScatteringFactor } from './lobatoParameters'

// Complex number utilities
function complexAdd(a, b) {
  return { real: a.real + b.real, imag: a.imag + b.imag }
}

function complexMul(a, b) {
  return {
    real: a.real * b.real - a.imag * b.imag,
    imag: a.real * b.imag + a.imag * b.real
  }
}

function complexExp(theta) {
  return { real: Math.cos(theta), imag: Math.sin(theta) }
}

function complexAbs(c) {
  return Math.sqrt(c.real ** 2 + c.imag ** 2)
}

function complexMulScalar(c, s) {
  return { real: c.real * s, imag: c.imag * s }
}

export function performGOptimization(params) {
  const {
    latticeType,
    anm,  // Lattice parameter a in meters (nm * 1e-9)
    bnm,  // Lattice parameter b in meters
    cnm,  // Lattice parameter c in meters
    alpha,
    beta,
    gamma,
    accelVoltage,
    hRange,
    kRange,
    lRange,
    materialThickness,
    noThickness,
    atoms,  // Array of { name, Z, multiplicity, isMagnetic, coordinates: [{x, y, z, spinUp}] }
  } = params

  // Calculate prerequisites - EXACTLY as Python does
  const crystalVolume = calculateCrystalVolume(anm, bnm, cnm, alpha, beta, gamma)
  const relativisticWaveLength = calculateRelativisticWaveLength(accelVoltage)
  
  // Vg Prefactor - EXACT from Python:
  // self.Vg_Prefactor = ((47.86*1e-20) / (self.Crystal_Volume))
  // According to kirkland book: electron unit (1.6e19) is converted to volt-angstrom: 14.4 volt-angstrom
  const vgPrefactor = (47.86e-20) / crystalVolume

  const results = []
  let maxPSF = 0
  let maxPSFData = { h: 0, k: 0, l: 0, psf: 0, extinctionDistance: 0 }

  // Iterate through all G(hkl) vectors - EXACT same loop order as Python
  // Python: for h_index in range(self.h, -(self.h+1), -1):
  for (let h = hRange; h >= -hRange; h--) {
    for (let k = kRange; k >= -kRange; k--) {
      for (let l = lRange; l >= -lRange; l--) {
        // Skip (0,0,0) - EXACT as Python
        if (h === 0 && k === 0 && l === 0) continue

        // Calculate g magnitude (1/dhkl) - EXACT as Python
        // Python: self.g_magnitude = VDHKL.Do_Calculate_Crystal_Volume_and_dhkl().Calculate_Dhkl(...)
        const gMagnitude = calculateDhkl(latticeType, h, k, l, anm, bnm, cnm, alpha, beta, gamma)

        // Calculate scattering factor and Fourier component - EXACT as Python
        let fScatt = { real: 0, imag: 0 }
        const magneticAtomsBasis = []

        for (const atom of atoms) {
          const Z = parseInt(atom.Z)
          
          // Python: self.Lobato_Scattering_Factor = 0
          // Then loops through coordinates and adds exp factor
          const lobatoScatteringFactor = calculateLobatoScatteringFactor(Z, gMagnitude)

          for (const coord of atom.coordinates) {
            const x = coord.x
            const y = coord.y
            const z = coord.z

            // Python: GU = (h_index*x_coordinate + k_index*y_coordinate + l_index*z_coordinate)
            const GU = h * x + k * y + l * z
            
            // Python: exp_factor = np.exp((0+1j)*(2*np.pi*GU))
            const expFactor = complexExp(2 * Math.PI * GU)
            
            // Python: self.FSCATT = self.FSCATT + (self.Lobato_Scattering_Factor * exp_factor)
            fScatt = complexAdd(fScatt, complexMulScalar(expFactor, lobatoScatteringFactor))

            // Track magnetic atom coordinates - EXACT as Python
            if (atom.isMagnetic) {
              magneticAtomsBasis.push({
                x, y, z,
                spin: coord.spinUp ? 1 : (coord.spinDn ? -1 : 1)
              })
            }
          }
        }

        // Python: self.VG = self.FSCATT * self.Vg_Prefactor
        const VG = complexMulScalar(fScatt, vgPrefactor)
        const VGReal = VG.real
        const VGImag = VG.imag
        
        // Python: self.VG_Phase = math.atan2(self.VG_Imaginary_Part, self.VG_Real_Part)
        const VGPhase = Math.atan2(VGImag, VGReal)
        const VGMagnitude = complexAbs(VG)

        // Calculate Partial Structure Factor (PSF) for magnetic atoms - EXACT as Python
        // Python: self.PSF = (0 + 0j)
        let PSF = { real: 0, imag: 0 }
        
        for (const magAtom of magneticAtomsBasis) {
          // Python: mag_GU = ((h_index*magnetic_cord_x) + (k_index*magnetic_cord_y) + (l_index*magnetic_cord_z))
          const magGU = h * magAtom.x + k * magAtom.y + l * magAtom.z
          
          // Python: self.PSF = self.PSF + (((np.exp((0-1j)*((2*np.pi*mag_GU) + self.VG_Phase)))) * Spin_Alignment_List[spin_counter])
          // Note: Python uses (0-1j) which is -i, so we negate the angle
          const expTerm = complexExp(-(2 * Math.PI * magGU + VGPhase))
          PSF = complexAdd(PSF, complexMulScalar(expTerm, magAtom.spin))
        }

        // Python: self.PSF_Real = self.PSF.real
        const PSFReal = PSF.real
        const PSFImag = PSF.imag
        
        // Python uses abs(self.PSF_Real) for PSF
        const PSFAbs = Math.abs(PSFReal)

        // Calculate Extinction Distance - EXACT as Python
        // Python:
        // Bragg_angle = (np.arcsin(((self.Relativistic_Wave_Length * self.g_magnitude) / 2)))
        // Ext_nume = (np.pi * self.Crystal_Volume * np.cos(Bragg_angle/2))
        // Ext_denu = (self.Relativistic_Wave_Length * np.abs(self.FSCATT))
        // self.Extinction_distance = (Ext_nume / Ext_denu)
        
        const braggAngle = Math.asin((relativisticWaveLength * gMagnitude) / 2)
        const extNume = Math.PI * crystalVolume * Math.cos(braggAngle / 2)
        const extDenu = relativisticWaveLength * complexAbs(fScatt)
        const extinctionDistance = extNume / extDenu

        // Calculate optimized parameter - EXACT as Python
        // Python: self.emcd_optimized_parameter = ((self.Extinction_distance / (np.pi * self.cnm)) * 
        //         ((np.sin(((np.pi * self.material_thickness_nm)/(self.Extinction_distance))))**2) * (abs(self.PSF_Real)))
        let emcdOptimizedParameter = 0
        if (!noThickness && materialThickness > 0) {
          emcdOptimizedParameter = (
            (extinctionDistance / (Math.PI * cnm)) *
            (Math.sin((Math.PI * materialThickness) / extinctionDistance) ** 2) *
            PSFAbs
          )
        }

        // Store result - convert extinction distance to nm as Python does
        // Python: self.Extinction_distance_list.append(self.Extinction_distance/1e-9)
        const result = {
          h,
          k,
          l,
          Vg: VGMagnitude,
          phase: VGPhase,
          SF: PSFAbs,
          extinctionDistance: extinctionDistance / 1e-9, // Convert to nm
          optimizedParameter: emcdOptimizedParameter
        }
        results.push(result)

        // Track maximum PSF - EXACT as Python
        // Python: if (np.abs(self.PSF_Real) > Max_PSF):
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

// Sort results by a specific column
export function sortResults(results, column, ascending = true) {
  const sorted = [...results].sort((a, b) => {
    const valA = a[column]
    const valB = b[column]
    return ascending ? valA - valB : valB - valA
  })
  return sorted
}

// Export results to CSV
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
