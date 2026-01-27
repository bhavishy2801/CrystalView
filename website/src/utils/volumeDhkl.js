// Volume and d(hkl) Calculator - matching Python volume_dhkl_class.py EXACTLY

function degToRad(deg) {
  return deg * Math.PI / 180
}

// Calculate the Crystal volume with generalized formula
// EXACT match to Python: (a*b*c) * sqrt(1 - cos²α - cos²β - cos²γ + 2*cosα*cosβ*cosγ)
export function calculateCrystalVolume(a, b, c, alpha, beta, gamma) {
  // a, b, c are already passed as nm distance (converted to meters: nm * 1e-9)
  const cosAlpha = Math.cos(degToRad(alpha))
  const cosBeta = Math.cos(degToRad(beta))
  const cosGamma = Math.cos(degToRad(gamma))
  
  // Python: crystal_volume = (a*b*c)* np.sqrt(1 - (np.cos(np.deg2rad(alpha))**2) - (np.cos(np.deg2rad(beta))**2) - (np.cos(np.deg2rad(gama))**2) 
  //         + 2 * (np.cos(np.deg2rad(alpha))) * (np.cos(np.deg2rad(beta))) * (np.cos(np.deg2rad(gama))))
  const crystalVolume = (a * b * c) * Math.sqrt(
    1 - (cosAlpha ** 2) - (cosBeta ** 2) - (cosGamma ** 2) + 
    2 * cosAlpha * cosBeta * cosGamma
  )
  
  return crystalVolume
}

// Calculate d(hkl) - interplanar distance
// RETURNS 1/dhkl (g magnitude) - EXACT as Python which returns (1/dhkl)
export function calculateDhkl(latticeType, h, k, l, a, b, c, alpha, beta, gamma) {
  // a, b, c should be passed in meters (same units as Python - nm distance)
  const sinAlpha = Math.sin(degToRad(alpha))
  const sinBeta = Math.sin(degToRad(beta))
  const sinGamma = Math.sin(degToRad(gamma))
  const cosAlpha = Math.cos(degToRad(alpha))
  const cosBeta = Math.cos(degToRad(beta))
  const cosGamma = Math.cos(degToRad(gamma))
  
  let dhkl
  
  // Cubic (SC, BCC, FCC) - EXACT as Python
  if (['Cubic', 'cubic', 'CUBIC', 'c', 'C', 'B', 'b', 'BCC', 'bcc', 'FCC', 'fcc', 'F', 'f', 'SC', 'sc'].includes(latticeType)) {
    // Python: nume = a; denu = np.sqrt((h**2) + (k**2) + (l**2)); dhkl = (nume/denu); return (1/dhkl)
    const nume = a
    const denu = Math.sqrt((h ** 2) + (k ** 2) + (l ** 2))
    dhkl = nume / denu
    return 1 / dhkl
  }
  
  // Tetragonal - EXACT as Python
  if (['Tetragonal', 'TET', 'tet', 'T', 't'].includes(latticeType)) {
    // Python: nume = (a * c); denu = np.sqrt(((c**2)*((h**2)+(k**2))) + ((l*a)**2)); dhkl = (nume/denu); return (1/dhkl)
    const nume = a * c
    const denu = Math.sqrt(((c ** 2) * ((h ** 2) + (k ** 2))) + ((l * a) ** 2))
    dhkl = nume / denu
    return 1 / dhkl
  }
  
  // Hexagonal - EXACT as Python
  if (['hcp', 'HCP', 'HEXAGONAL', 'hexagonal', 'Hexagonal', 'h', 'H'].includes(latticeType)) {
    // Python: nume = (np.sqrt(3) * (a * c)); denu = np.sqrt(((4*(c**2))*((h**2)+(k**2)+(h*k))) + (3*((a*l)**2))); dhkl = (nume/denu); return (1/dhkl)
    const nume = Math.sqrt(3) * a * c
    const denu = Math.sqrt(((4 * (c ** 2)) * ((h ** 2) + (k ** 2) + (h * k))) + (3 * ((a * l) ** 2)))
    dhkl = nume / denu
    return 1 / dhkl
  }
  
  // Orthorhombic - EXACT as Python
  if (['o', 'O', 'ORTHORHOMBIC', 'orthorhombic', 'ortho', 'Orthorhombic'].includes(latticeType)) {
    // Python: t = (((h**2)/(a**2)) + ((k**2)/(b**2)) + ((l**2)/(c**2))); dhkl = (1/np.sqrt(t)); return (1/dhkl)
    const t = ((h ** 2) / (a ** 2)) + ((k ** 2) / (b ** 2)) + ((l ** 2) / (c ** 2))
    dhkl = 1 / Math.sqrt(t)
    return 1 / dhkl
  }
  
  // Rhombohedral - EXACT as Python
  if (['R', 'r', 'Rhombhohedral', 'RH', 'rh', 'RHOMBHOHEDRAL'].includes(latticeType)) {
    // Python formula for rhombohedral:
    // denu = ( (((h**2) + (k**2) + (l**2))*(sinalpha**2)) + ((2*( (h*k) + (k*l) + (h*l)))*(cosalpha**2))  - cosalpha )
    const nume = (a ** 2) * (1 - (3 * (cosAlpha ** 2)) + (2 * (cosAlpha ** 3)))
    const denu = (((h ** 2) + (k ** 2) + (l ** 2)) * (sinAlpha ** 2)) + 
                 ((2 * ((h * k) + (k * l) + (h * l))) * (cosAlpha ** 2)) - cosAlpha
    dhkl = Math.sqrt(nume / denu)
    return 1 / dhkl
  }
  
  // Monoclinic - EXACT as Python
  if (['M', 'm', 'Monoclinic', 'monoclinic', 'MONOCLINIC'].includes(latticeType)) {
    // Python uses beta angle
    const t1 = (h ** 2) / (a ** 2)
    const t2 = ((k ** 2) * (sinBeta ** 2)) / (b ** 2)
    const t3 = (l ** 2) / (c ** 2)
    const t4 = (-2 * h * l * cosBeta) / (a * c)
    const t5 = 1 / (sinBeta ** 2)
    const tot = t5 * (t1 + t2 + t3 + t4)
    dhkl = 1 / Math.sqrt(tot)
    return 1 / dhkl
  }
  
  // Triclinic - EXACT as Python
  if (['Tri', 'tri', 'Triclinic', 'triclinic', 'TRICLINIC'].includes(latticeType)) {
    const nume = 1 - (cosAlpha ** 2) - (cosBeta ** 2) - (cosGamma ** 2) + 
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
