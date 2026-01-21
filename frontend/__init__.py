# Frontend module initialization
import os
import sys

FRONTEND_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(FRONTEND_DIR)
IMAGES_DIR = os.path.join(FRONTEND_DIR, "Images")

# Add project root to path for imports
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
# Import theme module for easy access
from frontend.ui_theme import Theme, Fonts, style_button, style_panel