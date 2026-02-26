# -*- coding: utf-8 -*-
"""
volume_dhkl_class — Unit-cell volume and d-spacing calculations.

Supports all seven crystal systems:
Cubic, Tetragonal, Hexagonal, Orthorhombic, Rhombohedral, Monoclinic, Triclinic.
"""

from __future__ import division

import numpy as np


class Do_Calculate_Crystal_Volume_and_dhkl:
    """Calculate crystal volume V and reciprocal-lattice magnitude 1/d(hkl)."""

    # ------------------------------------------------------------------
    # Volume (generalised formula, works for any lattice)
    # ------------------------------------------------------------------
    @staticmethod
    def Calculate_Crystal_Volume(a, b, c, alpha, beta, gama):
        """Return the unit-cell volume [m³].

        Parameters are lattice lengths in **metres** and angles in **degrees**.
        """
        ca = np.cos(np.deg2rad(alpha))
        cb = np.cos(np.deg2rad(beta))
        cg = np.cos(np.deg2rad(gama))
        return a * b * c * np.sqrt(1 - ca**2 - cb**2 - cg**2 + 2 * ca * cb * cg)

    # ------------------------------------------------------------------
    # 1/d(hkl)  (g-magnitude for given lattice type)
    # ------------------------------------------------------------------
    def Calculate_Dhkl(self, Lattice_Type, h, k, l, a, b, c, alpha, beta, gama):
        """Return 1/d(hkl) [m⁻¹].

        Parameters
        ----------
        Lattice_Type : str   Lattice system name (case-insensitive).
        h, k, l      : int   Miller indices.
        a, b, c      : float Lattice parameters [m].
        alpha, beta, gama : float  Lattice angles [degrees].
        """
        lt = Lattice_Type.strip().upper()

        # ---- Cubic ----
        if lt in ("CUBIC", "C", "B", "BCC", "FCC", "F", "SC"):
            return np.sqrt(h**2 + k**2 + l**2) / a

        # ---- Tetragonal ----
        if lt in ("TETRAGONAL", "TET", "T"):
            dhkl = (a * c) / np.sqrt(c**2 * (h**2 + k**2) + (l * a)**2)
            return 1 / dhkl

        # ---- Hexagonal ----
        if lt in ("HCP", "HEXAGONAL", "H"):
            num = np.sqrt(3) * a * c
            den = np.sqrt(4 * c**2 * (h**2 + k**2 + h * k) + 3 * (a * l)**2)
            return den / num   # 1/dhkl

        # ---- Orthorhombic ----
        if lt in ("O", "ORTHORHOMBIC", "ORTHO"):
            t = (h / a)**2 + (k / b)**2 + (l / c)**2
            return np.sqrt(t)

        # ---- Rhombohedral ----
        if lt in ("R", "RH", "RHOMBHOHEDRAL", "RHOMBOHEDRAL"):
            ca = np.cos(np.deg2rad(alpha))
            sa = np.sin(np.deg2rad(alpha))
            num = a**2 * (1 - 3 * ca**2 + 2 * ca**3)
            den = ((h**2 + k**2 + l**2) * sa**2
                   + 2 * (h*k + k*l + h*l) * (ca**2 - ca))
            return 1 / np.sqrt(num / den)

        # ---- Monoclinic ----
        if lt in ("M", "MONOCLINIC"):
            cb = np.cos(np.deg2rad(beta))
            sb = np.sin(np.deg2rad(beta))
            t = ((h / a)**2 + (k * sb / b)**2 + (l / c)**2
                 - 2 * h * l * cb / (a * c)) / sb**2
            return np.sqrt(t)

        # ---- Triclinic ----
        if lt in ("TRI", "TRICLINIC"):
            ca = np.cos(np.deg2rad(alpha))
            cb = np.cos(np.deg2rad(beta))
            cg = np.cos(np.deg2rad(gama))
            sa = np.sin(np.deg2rad(alpha))
            sb = np.sin(np.deg2rad(beta))
            sg = np.sin(np.deg2rad(gama))

            V2 = 1 - ca**2 - cb**2 - cg**2 + 2 * ca * cb * cg
            denom = ((h * sa / a)**2 + (k * sb / b)**2 + (l * sg / c)**2
                     + 2 * k * l * ca / (b * c)
                     + 2 * h * l * cb / (a * c)
                     + 2 * h * k * cg / (a * b))
            return np.sqrt(denom / V2)

        raise ValueError(f"Unsupported lattice type: {Lattice_Type!r}")