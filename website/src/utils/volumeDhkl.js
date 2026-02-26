/**
 * Volume and d(hkl) Calculator
 * 
 * Calculates crystal unit cell volume and interplanar spacing (d-spacing)
 * for various crystal lattice types.
 * Implementation matches Python volume_dhkl_class.py exactly.
 * 
 * @module volumeDhkl
 */

/**
 * Converts degrees to radians
 * @private
 * @param {number} deg - Angle in degrees
 * @returns {number} Angle in radians
 */
function degToRad(deg) {
  return deg * Math.PI / 180
}

/**
 * Calculates the crystal unit cell volume using the generalized formula.
 * Formula: V = abc × √(1 - cos²α - cos²β - cos²γ + 2cosα·cosβ·cosγ)
 * 
 * @param {number} a - Lattice parameter a in meters
 * @param {number} b - Lattice parameter b in meters
 * @param {number} c - Lattice parameter c in meters
 * @param {number} alpha - Angle α in degrees
 * @param {number} beta - Angle β in degrees
 * @param {number} gamma - Angle γ in degrees
 * @returns {number} Crystal volume in cubic meters
 */
export function calculateCrystalVolume(a, b, c, alpha, beta, gamma) {
  const cosAlpha = Math.cos(degToRad(alpha))
  const cosBeta = Math.cos(degToRad(beta))
  const cosGamma = Math.cos(degToRad(gamma))
  
  return (a * b * c) * Math.sqrt(
    1 - (cosAlpha ** 2) - (cosBeta ** 2) - (cosGamma ** 2) + 
    2 * cosAlpha * cosBeta * cosGamma
  )
}

/**
 * Calculates the reciprocal of d(hkl) spacing (g magnitude = 1/d_hkl).
 * Supports multiple crystal systems: Cubic, Tetragonal, Hexagonal,
 * Orthorhombic, Rhombohedral, Monoclinic, and Triclinic.
 * 
 * @param {string} latticeType - Crystal system type (e.g., 'Cubic', 'Hexagonal')
 * @param {number} h - Miller index h
 * @param {number} k - Miller index k
 * @param {number} l - Miller index l
 * @param {number} a - Lattice parameter a in meters
 * @param {number} b - Lattice parameter b in meters
 * @param {number} c - Lattice parameter c in meters
 * @param {number} alpha - Angle α in degrees
 * @param {number} beta - Angle β in degrees
 * @param {number} gamma - Angle γ in degrees
 * @returns {number} Reciprocal d-spacing (1/d_hkl) in 1/meters
 */
export function calculateDhkl(latticeType, h, k, l, a, b, c, alpha, beta, gamma) {
  const sinAlpha = Math.sin(degToRad(alpha))
  const sinBeta = Math.sin(degToRad(beta))
  const sinGamma = Math.sin(degToRad(gamma))
  const cosAlpha = Math.cos(degToRad(alpha))
  const cosBeta = Math.cos(degToRad(beta))
  const cosGamma = Math.cos(degToRad(gamma))
  
  let dhkl
  
  // Cubic (SC, BCC, FCC)
  if (['Cubic', 'cubic', 'CUBIC', 'c', 'C', 'B', 'b', 'BCC', 'bcc', 'FCC', 'fcc', 'F', 'f', 'SC', 'sc'].includes(latticeType)) {
    const numerator = a
    const denominator = Math.sqrt((h ** 2) + (k ** 2) + (l ** 2))
    dhkl = numerator / denominator
    return 1 / dhkl
  }
  
  // Tetragonal
  if (['Tetragonal', 'TET', 'tet', 'T', 't'].includes(latticeType)) {
    const numerator = a * c
    const denominator = Math.sqrt(((c ** 2) * ((h ** 2) + (k ** 2))) + ((l * a) ** 2))
    dhkl = numerator / denominator
    return 1 / dhkl
  }
  
  // Hexagonal
  if (['hcp', 'HCP', 'HEXAGONAL', 'hexagonal', 'Hexagonal', 'h', 'H'].includes(latticeType)) {
    const numerator = Math.sqrt(3) * a * c
    const denominator = Math.sqrt(((4 * (c ** 2)) * ((h ** 2) + (k ** 2) + (h * k))) + (3 * ((a * l) ** 2)))
    dhkl = numerator / denominator
    return 1 / dhkl
  }
  
  // Orthorhombic
  if (['o', 'O', 'ORTHORHOMBIC', 'orthorhombic', 'ortho', 'Orthorhombic'].includes(latticeType)) {
    const t = ((h ** 2) / (a ** 2)) + ((k ** 2) / (b ** 2)) + ((l ** 2) / (c ** 2))
    dhkl = 1 / Math.sqrt(t)
    return 1 / dhkl
  }
  
  // Rhombohedral
  if (['R', 'r', 'Rhombhohedral', 'RH', 'rh', 'RHOMBHOHEDRAL'].includes(latticeType)) {
    const numerator = (a ** 2) * (1 - (3 * (cosAlpha ** 2)) + (2 * (cosAlpha ** 3)))
    const denominator = (((h ** 2) + (k ** 2) + (l ** 2)) * (sinAlpha ** 2)) + 
                 ((2 * ((h * k) + (k * l) + (h * l))) * (cosAlpha ** 2)) - cosAlpha
    dhkl = Math.sqrt(numerator / denominator)
    return 1 / dhkl
  }
  
  // Monoclinic
  if (['M', 'm', 'Monoclinic', 'monoclinic', 'MONOCLINIC'].includes(latticeType)) {
    const t1 = (h ** 2) / (a ** 2)
    const t2 = ((k ** 2) * (sinBeta ** 2)) / (b ** 2)
    const t3 = (l ** 2) / (c ** 2)
    const t4 = (-2 * h * l * cosBeta) / (a * c)
    const t5 = 1 / (sinBeta ** 2)
    const tot = t5 * (t1 + t2 + t3 + t4)
    dhkl = 1 / Math.sqrt(tot)
    return 1 / dhkl
  }
  
  // Triclinic
  if (['Tri', 'tri', 'Triclinic', 'triclinic', 'TRICLINIC'].includes(latticeType)) {
    const numerator = 1 - (cosAlpha ** 2) - (cosBeta ** 2) - (cosGamma ** 2) + 
                 (2 * cosAlpha * cosBeta * cosGamma)
    const t1 = ((h ** 2) / (a ** 2)) * (sinAlpha ** 2)
    const t2 = ((k ** 2) / (b ** 2)) * (sinBeta ** 2)
    const t3 = ((l ** 2) / (c ** 2)) * (sinGamma ** 2)
    const t4 = ((2 * k * l) / (b * c)) * cosAlpha
    const t5 = ((2 * h * l) / (a * c)) * cosBeta
    const t6 = ((2 * h * k) / (a * b)) * cosGamma
    const totDenu = t1 + t2 + t3 + t4 + t5 + t6
    dhkl = Math.sqrt(nume / totDenu)
    return 1 / dhkl
  }
  
  // Default to cubic if unknown
  const nume = a
  const denu = Math.sqrt((h ** 2) + (k ** 2) + (l ** 2))
  dhkl = nume / denu
  return 1 / dhkl
}
