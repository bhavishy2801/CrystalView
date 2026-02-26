# -*- coding: utf-8 -*-
"""Volume_dhkl — Unit-cell volume and interplanar distance calculations."""

import os, sys

VOLUME_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(VOLUME_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
