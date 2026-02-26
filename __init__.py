# -*- coding: utf-8 -*-
"""
CrystalView - EMCD GUI Application
====================================
Electron Microscopy Circular Dichroism GUI for calculating optimized
G(hkl) vectors, Fourier components, extinction distances, and partial
structure factors.

Author: Devendra Singh Negi, Uppsala University, Sweden
"""

import os
import sys

# ---------------------------------------------------------------------------
# Project directory layout
# ---------------------------------------------------------------------------
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.join(PROJECT_ROOT, "frontend")
BACKEND_DIR = os.path.join(PROJECT_ROOT, "backend")
DATA_DIR = os.path.join(PROJECT_ROOT, "data")
IMAGES_DIR = os.path.join(FRONTEND_DIR, "Images")

# Ensure the project root is on sys.path for relative imports
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
