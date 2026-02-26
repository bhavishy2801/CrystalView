# -*- coding: utf-8 -*-
"""
Make_Menus — Pop-up calculation menu dialogs.
"""

import os
import sys

MAKE_MENUS_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.dirname(MAKE_MENUS_DIR)
PROJECT_ROOT = os.path.dirname(FRONTEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
