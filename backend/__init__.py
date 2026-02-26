# -*- coding: utf-8 -*-
"""
backend — Physics calculation modules for CrystalView.

Subpackages
-----------
G_Optimization     G(hkl) optimisation workflow.
Load_structure     WIEN2K structure-file parser.
Lobato_Constants   Lobato electron-scattering fitting parameters.
Physics_Constans   Fundamental physical constants.
TEM_Properties     Relativistic TEM property calculators.
Volume_dhkl        Unit-cell volume and d-spacing calculations.
"""

import os
import sys

BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)
DATA_DIR = os.path.join(PROJECT_ROOT, "data")

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
