# -*- coding: utf-8 -*-
"""G_Optimization — Optimise G(hkl) for maximum EMCD signal."""

import os, sys

G_OPTIMIZATION_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(G_OPTIMIZATION_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
