# -*- coding: utf-8 -*-
"""
Physics_Constant — Fundamental physical constants.

All values are in SI units unless noted otherwise.
"""

import numpy as np


class Constants:
    """Container for commonly used physical constants."""

    def __init__(self):
        # Electromagnetic
        self.Electron_Charge          = 1.6e-19            # C
        self.Vacuum_Permeability      = 4 * np.pi * 1e-7   # N/A²
        self.Vacuum_Permitivity       = 8.854187e-12        # F/m
        self.Coulomb_Constant_k       = 9e9                 # N·m²/C²

        # Quantum / atomic
        self.Plank_Constant           = 6.64e-34            # J·s
        self.h_cross                  = 1.054571800e-34     # J·s  (ℏ)
        self.Bohr_Radius              = 0.529e-10           # m
        self.Bohr_Magneton            = 9.274009e-24        # J/T
        self.Rydberg_Constant         = 1.0973731e-7        # m⁻¹
        self.Faraday_Constant_F       = 96485.309           # C/mol

        # Masses
        self.Electron_Rest_Mass       = 9.1e-31             # kg
        self.Proton_Rest_Mass         = 1.6726231e-27       # kg

        # Kinematic
        self.Velocity_of_Light        = 3e8                 # m/s
        self.Gravitational_Acceleration = 9.87              # m/s²

        # Thermodynamic
        self.Boltzman_constant        = 1.380649e-23        # J/K
        self.Stefen_Boltzman_Constant = 5.670367e-8         # W/(m²·K⁴)
        self.Wein_Displacement_w      = 2.897756e-3         # m·K

        # Other
        self.PI                       = np.pi
        self.Avagadro_Number          = 6.0221e23           # mol⁻¹
        self.One_Radian_to_Degree     = 57.295779
        self.One_Degreee_to_Radian    = 0.0174532