# -*- coding: utf-8 -*-
"""
Tem_properties — Relativistic TEM property calculations.

Provides wavelength, relativistic factor, wave-vector, mass, velocity,
kinetic-energy and interaction-parameter computations for a transmission
electron microscope at a given accelerating voltage.
"""

from __future__ import division

import numpy as np


class Calculate_TEM_Properties:
    """Calculate relativistic TEM beam properties."""

    # Fundamental constants (SI)
    h   = 6.63e-34    # Planck constant  [J·s]
    e   = 1.6e-19     # Electron charge  [C]
    mo  = 9.1e-31     # Electron rest mass [kg]
    c   = 3e8         # Speed of light   [m/s]

    def __init__(self):
        self.moc2 = self.mo * self.c ** 2

    # ------------------------------------------------------------------
    # Core calculations
    # ------------------------------------------------------------------
    def Calculate_Relativistic_WaveLength(self, voltage_kv):
        """Return the relativistic de Broglie wavelength [m].

        Parameters
        ----------
        voltage_kv : float
            Accelerating voltage in **kilo-volts**.
        """
        V = voltage_kv * 1e3            # convert kV → V
        self.ev = V * self.e
        numerator   = self.h * self.c
        denominator = self.e * V * (self.e * V + 2 * self.moc2)
        return numerator / np.sqrt(denominator)

    def Calculate_Relativistic_Factor(self):
        """Return γ = 1 + eV / (m₀c²)."""
        return 1 + self.ev / self.moc2

    def Calculate_K_Wave_Vector(self):
        """Return the electron wave-vector magnitude k = 2π / λ."""
        return (2 * np.pi) / self.Calculate_Relativistic_WaveLength()

    def Calculate_Relativistic_Mass(self):
        """Return the relativistic electron mass γ·m₀."""
        return self.mo * self.Calculate_Relativistic_Factor()

    def Calculate_Electron_Velocity(self):
        """Return the relativistic electron velocity [m/s]."""
        numerator   = np.sqrt(self.ev * (self.ev + 2 * self.moc2))
        denominator = self.ev + self.moc2
        return self.c * (numerator / denominator)

    def Calculate_Kinetic_Energy(self):
        """Return kinetic energy [keV]."""
        KE = 0.5 * self.mo * self.Calculate_Electron_Velocity() ** 2
        return KE / 1.6e-16   # J → keV

    def Calculate_Interaction_Parameter(self):
        """Return the electron-specimen interaction parameter σ."""
        lam = self.Calculate_Relativistic_WaveLength()
        m_rel = self.Calculate_Relativistic_Mass()
        return (2 * np.pi * m_rel * self.e * lam) / (self.h ** 2)