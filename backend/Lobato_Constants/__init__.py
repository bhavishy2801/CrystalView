# -*- coding: utf-8 -*-
"""Lobato_Constants — Lobato electron-scattering fitting parameters (Z = 1–100)."""

import os, sys

LOBATO_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(LOBATO_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
