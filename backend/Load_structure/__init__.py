# Load_structure module initialization
import os
import sys

LOAD_STRUCTURE_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(LOAD_STRUCTURE_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

# Add project root to path for imports
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
