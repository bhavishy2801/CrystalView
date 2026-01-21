#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
EMCD GUI - Main Entry Point
============================
Electron Microscopy Circular Dichroism GUI Application

This is the main entry point for the EMCD GUI application.
Run this file to start the application.

Author: Devendra Singh Negi, Uppsala University, Sweden
"""

import os
import sys

# Setup the project root path
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))

# Add project root to Python path for proper imports
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

# Import the main GUI module
from EMCD_GUI_beta import Create_Main_Dialog
import wx


def main():
    """Main function to start the EMCD GUI application."""
    app = wx.App()
    
    # Create the main dialog
    main_dialog = Create_Main_Dialog()
    main_dialog.Create_Menu_On_StatusBar()
    main_dialog.Show()
    
    # Start the main event loop
    app.MainLoop()


if __name__ == "__main__":
    main()
