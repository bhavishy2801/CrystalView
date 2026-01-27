// TEM Properties Calculator - matching Python Tem_properties.py EXACTLY
import { Constants } from './physicsConstants'

export function calculateRelativisticWaveLength(voltageKV) {
  // EXACT match to Python: Voltage = Voltage * 1000
  const voltage = voltageKV * 1000 // Convert to volts
  
  // Use EXACT same constants as Python
  const h = 6.63e-34   // Planck constant (same as Python: self.h = 6.63*1e-34)
  const e = 1.6e-19    // Electron charge (same as Python: self.e = 1.6*1e-19)
  const mo = 9.1e-31   // Electron mass (same as Python: self.mo = 9.1*1e-31)
  const c = 3e8        // Speed of light (same as Python: self.c = 3*1e8)

  // Python formula:
  // nume = self.h * self.c
  // denu = (self.e * Voltage) * ((self.e * Voltage) + (2*self.mo*(self.c**2)))
  // Relativistic_wave_length = (nume/np.sqrt(denu))
  
  const nume = h * c
  const denu = (e * voltage) * ((e * voltage) + (2 * mo * (c ** 2)))
  const relativisticWaveLength = nume / Math.sqrt(denu)
  
  return relativisticWaveLength
}

export function calculateRelativisticFactor(voltageKV) {
  const voltage = voltageKV * 1000
  const e = 1.6e-19
  const mo = 9.1e-31
  const c = 3e8
  const moc2 = mo * (c ** 2)
  const ev = voltage * e
  
  return 1 + (ev / moc2)
}

export function calculateKWaveVector(voltageKV) {
  return (2 * Math.PI) / calculateRelativisticWaveLength(voltageKV)
}
