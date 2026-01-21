# Physics_Constants module initialization
import os
import sys

PHYSICS_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(PHYSICS_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

# Add project root to path for imports
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)
