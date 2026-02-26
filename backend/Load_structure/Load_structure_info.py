# -*- coding: utf-8 -*-
"""
Load_structure_info — Parse crystal structure files.

Currently supports the WIEN2K ``.struct`` format.  Additional formats
(VASP POSCAR, XYZ, etc.) can be added as new methods.
"""

import re
import os
import sys

# ---------------------------------------------------------------------------
# Path setup
# ---------------------------------------------------------------------------
LOAD_STRUCT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(LOAD_STRUCT_DIR)
PROJECT_ROOT = os.path.dirname(BACKEND_DIR)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)


# ═══════════════════════════════════════════════════════════════════════════
# Public API
# ═══════════════════════════════════════════════════════════════════════════

class Extract_Structure_Info:
    """Dispatch to the correct parser based on file extension."""

    def __init__(self):
        self.source_folder = PROJECT_ROOT

    def Extract_Info(self, structure_file_path):
        """Return a tuple of parsed structure data.

        Returns
        -------
        (material_name, lattice_type, n_inequivalent_atoms,
         lattice_params_angles, mult_list, atom_names, atom_Z,
         x_coords, y_coords, z_coords)
        """
        ext = os.path.splitext(structure_file_path)[1].lstrip(".")

        if ext == "struct":
            return self._parse_wien2k(structure_file_path)

        raise ValueError(f"Unsupported structure file format: .{ext}")

    # ------------------------------------------------------------------
    # WIEN2K .struct parser
    # ------------------------------------------------------------------
    def _parse_wien2k(self, path):
        """Parse a WIEN2K ``.struct`` file and return structured data."""

        with open(path, "r", encoding="utf-8") as fh:
            material_name = fh.readline().split()[0]
            body = fh.read()

        # Lattice info
        lattice_info = re.findall(r".*NONEQUIV*.+\s", body)
        lattice_type = lattice_info[0].split()[0]
        n_inequiv = int(
            [x for x in lattice_info[0].split() if x.isdigit()][0]
        )

        # Multiplicities
        mult_list = re.findall(r"MULT=\s+([0-9]*)", body)

        # Atom names & atomic numbers
        atom_entries = re.findall(r".*NPT.*", body)
        atom_names, atom_z = [], []
        for entry in atom_entries:
            parts = entry.split()
            atom_names.append(parts[0])
            atom_z.append(parts[-1])

        # Coordinates
        x_coords = [m.split("=")[1] for m in re.findall(r"X=[-+]?\d*\.?\d+", body)]
        y_coords = [m.split("=")[1] for m in re.findall(r"Y=[-+]?\d*\.?\d+", body)]
        z_coords = [m.split("=")[1] for m in re.findall(r"Z=[-+]?\d*\.?\d+", body)]

        # Lattice parameters & angles
        lattice_params_angles = self._parse_lattice_line(path)

        return (
            material_name, lattice_type, n_inequiv,
            lattice_params_angles, mult_list,
            atom_names, atom_z,
            x_coords, y_coords, z_coords,
        )

    # ------------------------------------------------------------------
    # Helpers
    # ------------------------------------------------------------------
    @staticmethod
    def _parse_lattice_line(path):
        """Read lattice parameters (Bohr → nm) and angles from the file."""
        with open(path, "r", encoding="utf-8") as fh:
            lines = fh.readlines()

        # Find the line after "MODE OF CALC"
        for idx, line in enumerate(lines):
            if "MODE OF CAL" in line:
                tokens = lines[idx + 1].split()
                break
        else:
            raise ValueError("Cannot find 'MODE OF CAL' marker in struct file.")

        BOHR_TO_NM = 0.529177 / 10  # Bohr → nm
        return [
            float(tokens[0]) * BOHR_TO_NM,   # a
            float(tokens[1]) * BOHR_TO_NM,   # b
            float(tokens[2]) * BOHR_TO_NM,   # c
            float(tokens[3]),                 # alpha
            float(tokens[4]),                 # beta
            float(tokens[5]),                 # gamma
        ]
