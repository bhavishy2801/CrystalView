# TEM_Properties module initialization
import os
import sys

TEM_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(TEM_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

# Add project root to path for imports
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
