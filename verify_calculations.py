# Verification script to compare Python calculations with JavaScript
# Run with: python verify_calculations.py

import sys
import os
import numpy as np

# Setup paths
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from backend.TEM_Properties.Tem_properties import Calculate_TEM_Properties
from backend.Volume_dhkl.volume_dhkl_class import Do_Calculate_Crystal_Volume_and_dhkl
from backend.Lobato_Constants.Lobato_parameter import Lobato_parameter

print('=== VERIFICATION OF PYTHON CALCULATIONS ===\n')

# Test 1: Relativistic Wavelength at 200 kV
print('1. Relativistic Wavelength at 200 kV:')
tem = Calculate_TEM_Properties()
lambda_val = tem.Calculate_Relativistic_WaveLength(200)
print(f'   Python: {lambda_val:.6e}')
print(f'   Expected: ~2.51e-12 m\n')

# Test 2: Crystal Volume for FeGe (Cubic, a=b=c=0.47nm, angles=90°)
print('2. Crystal Volume for FeGe (a=b=c=0.47e-9 m):')
a = 0.47e-9
calc = Do_Calculate_Crystal_Volume_and_dhkl()
volume = calc.Calculate_Crystal_Volume(a, a, a, 90, 90, 90)
print(f'   Python: {volume:.6e}')
print(f'   Expected: ~1.04e-28 m³\n')

# Test 3: d(hkl) calculation for (1,1,0) in Cubic
print('3. g-magnitude (1/d_hkl) for (1,1,0) Cubic, a=0.47e-9 m:')
g_mag = calc.Calculate_Dhkl('Cubic', 1, 1, 0, a, a, a, 90, 90, 90)
print(f'   Python: {g_mag:.6e}')
print(f'   Expected: 1/(a/sqrt(2)) = sqrt(2)/a = ~3.01e9 m⁻¹\n')

# Test 4: Lobato scattering factor for Fe (Z=26)
print('4. Lobato Scattering Factor for Fe (Z=26) at g=3e9:')
lobato = Lobato_parameter()
lobato.Get_Parameters(26)
print(f'   ai: {[f"{x:.3e}" for x in lobato.ai]}')
print(f'   bi: {[f"{x:.3e}" for x in lobato.bi]}')

g_magnitude = 3e9
scattering_factor = 0
for i in range(5):
    ai = lobato.ai[i] * 1e-10
    bi = lobato.bi[i] * 1e-20
    lobato_nume = ai * (2 + (bi * (g_magnitude ** 2)))
    lobato_deno = (1 + (bi * (g_magnitude ** 2))) ** 2
    scattering_factor += lobato_nume / lobato_deno
print(f'   Scattering factor: {scattering_factor:.6e}\n')

# Test 5: Lobato scattering factor for O (Z=8)
print('5. Lobato Scattering Factor for O (Z=8) at g=3e9:')
lobato.Get_Parameters(8)
print(f'   ai: {[f"{x:.3e}" for x in lobato.ai]}')
print(f'   bi: {[f"{x:.3e}" for x in lobato.bi]}')

scattering_factor_O = 0
for i in range(5):
    ai = lobato.ai[i] * 1e-10
    bi = lobato.bi[i] * 1e-20
    lobato_nume = ai * (2 + (bi * (g_magnitude ** 2)))
    lobato_deno = (1 + (bi * (g_magnitude ** 2))) ** 2
    scattering_factor_O += lobato_nume / lobato_deno
print(f'   Scattering factor: {scattering_factor_O:.6e}\n')

# Test 6: Lobato scattering factor for Ba (Z=56)
print('6. Lobato Scattering Factor for Ba (Z=56) at g=3e9:')
lobato.Get_Parameters(56)
print(f'   ai: {[f"{x:.3e}" for x in lobato.ai]}')
print(f'   bi: {[f"{x:.3e}" for x in lobato.bi]}')

scattering_factor_Ba = 0
for i in range(5):
    ai = lobato.ai[i] * 1e-10
    bi = lobato.bi[i] * 1e-20
    lobato_nume = ai * (2 + (bi * (g_magnitude ** 2)))
    lobato_deno = (1 + (bi * (g_magnitude ** 2))) ** 2
    scattering_factor_Ba += lobato_nume / lobato_deno
print(f'   Scattering factor: {scattering_factor_Ba:.6e}\n')

print('=== VERIFICATION COMPLETE ===')
print('Compare these values with JavaScript output to verify identical calculations.')
