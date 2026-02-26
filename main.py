#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
CrystalView - Main Entry Point
================================
Electron Microscopy Circular Dichroism (EMCD) GUI Application.

Run this file to launch the desktop application::

    python main.py

Author: Devendra Singh Negi, Uppsala University, Sweden
"""

import os
import sys

# ---------------------------------------------------------------------------
# Ensure project root is importable
# ---------------------------------------------------------------------------
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from EMCD_GUI_beta import CreateMainDialog
import wx


def main():
    """Create and run the wxPython application."""
    app = wx.App()
    dialog = CreateMainDialog()
    dialog.create_statusbar_menu()
    dialog.Show()
    app.MainLoop()


if __name__ == "__main__":
    main()
