# -*- coding: utf-8 -*-
"""Load_structure — Parse crystal structure files (WIEN2K, etc.)."""

import os, sys

LOAD_STRUCTURE_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(LOAD_STRUCTURE_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
