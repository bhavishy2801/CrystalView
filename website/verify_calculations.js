// Verification script to compare JavaScript calculations with Python
// Run with: node verify_calculations.js

import { calculateCrystalVolume, calculateDhkl } from './src/utils/volumeDhkl.js'
import { calculateRelativisticWaveLength } from './src/utils/temProperties.js'
import { calculateLobatoScatteringFactor, getLobatoParameters } from './src/utils/lobatoParameters.js'

console.log('=== VERIFICATION OF PYTHON vs JAVASCRIPT CALCULATIONS ===\n')

// Test 1: Relativistic Wavelength at 200 kV
console.log('1. Relativistic Wavelength at 200 kV:')
const lambda = calculateRelativisticWaveLength(200)
console.log(`   JavaScript: ${lambda.toExponential(6)}`)
console.log(`   Python expected: ~2.51e-12 m\n`)

// Test 2: Crystal Volume for FeGe (Cubic, a=b=c=0.47nm, angles=90°)
console.log('2. Crystal Volume for FeGe (a=b=c=0.47e-9 m):')
const a = 0.47e-9
const volume = calculateCrystalVolume(a, a, a, 90, 90, 90)
console.log(`   JavaScript: ${volume.toExponential(6)}`)
console.log(`   Expected: ~1.04e-28 m³\n`)

// Test 3: d(hkl) calculation for (1,1,0) in Cubic
console.log('3. g-magnitude (1/d_hkl) for (1,1,0) Cubic, a=0.47e-9 m:')
const gMag = calculateDhkl('Cubic', 1, 1, 0, a, a, a, 90, 90, 90)
console.log(`   JavaScript: ${gMag.toExponential(6)}`)
console.log(`   Expected: 1/(a/sqrt(2)) = sqrt(2)/a = ~3.01e9 m⁻¹\n`)

// Test 4: Lobato scattering factor for Fe (Z=26)
console.log('4. Lobato Scattering Factor for Fe (Z=26) at g=3e9:')
const params = getLobatoParameters(26)
console.log(`   ai: [${params.ai.map(x => x.toExponential(3)).join(', ')}]`)
console.log(`   bi: [${params.bi.map(x => x.toExponential(3)).join(', ')}]`)
const fScatt = calculateLobatoScatteringFactor(26, 3e9)
console.log(`   Scattering factor: ${fScatt.toExponential(6)}\n`)

// Test 5: Lobato scattering factor for O (Z=8)
console.log('5. Lobato Scattering Factor for O (Z=8) at g=3e9:')
const paramsO = getLobatoParameters(8)
console.log(`   ai: [${paramsO.ai.map(x => x.toExponential(3)).join(', ')}]`)
console.log(`   bi: [${paramsO.bi.map(x => x.toExponential(3)).join(', ')}]`)
const fScattO = calculateLobatoScatteringFactor(8, 3e9)
console.log(`   Scattering factor: ${fScattO.toExponential(6)}\n`)

// Test 6: Lobato scattering factor for Ba (Z=56)
console.log('6. Lobato Scattering Factor for Ba (Z=56) at g=3e9:')
const paramsBa = getLobatoParameters(56)
console.log(`   ai: [${paramsBa.ai.map(x => x.toExponential(3)).join(', ')}]`)
console.log(`   bi: [${paramsBa.bi.map(x => x.toExponential(3)).join(', ')}]`)
const fScattBa = calculateLobatoScatteringFactor(56, 3e9)
console.log(`   Scattering factor: ${fScattBa.toExponential(6)}\n`)

console.log('=== VERIFICATION COMPLETE ===')
console.log('Compare these values with Python output to verify identical calculations.')
