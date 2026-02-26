# -*- coding: utf-8 -*-
"""
frontend — UI layer for the CrystalView EMCD application.

Submodules
----------
ui_theme : Professional colour palette, fonts and style helpers.
Make_Menus : Pop-up menu dialogs.
"""

import os
import sys

FRONTEND_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(FRONTEND_DIR)
IMAGES_DIR = os.path.join(FRONTEND_DIR, "Images")

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from frontend.ui_theme import Theme, Fonts, style_button, style_panel