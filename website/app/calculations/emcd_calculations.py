"""
Physics and Crystal Calculations Module
Ported from the desktop application
"""

import numpy as np
import re
import os

class Constants:
    """Physical constants used in calculations"""
    def __init__(self):
        self.Electron_Charge = 1.6e-19
        self.Plank_Constant = 6.64e-34
        self.PI = np.pi
        self.Velocity_of_Light = 3e8
        self.Bohr_Radius = 0.529e-10
        self.Electron_Rest_Mass = 9.1e-31
        self.Boltzman_constant = 1.380649e-23
        self.Bohr_Magneton = 9.274009e-24
        self.h_cross = 1.054571800e-34
        self.Vacuum_Permeability = 4 * self.PI * 1e-7
        self.Vacuum_Permitivity = 8.854187e-12
        self.Rydberg_Constant = 1.0973731e-7
        self.Avagadro_Number = 6.0221e23
        self.Coulomb_Constant_k = 9e9
        self.Faraday_Constant_F = 96485.309
        self.Proton_Rest_Mass = 1.6726231e-27
        self.One_Radian_to_Degree = 57.295779
        self.One_Degreee_to_Radian = 0.0174532


class CrystalVolume:
    """Calculate crystal volume and d-spacing"""
    
    @staticmethod
    def calculate_crystal_volume(a, b, c, alpha, beta, gamma):
        """Calculate crystal volume for general triclinic system"""
        crystal_volume = (a * b * c) * np.sqrt(
            1 - (np.cos(np.deg2rad(alpha))**2) 
            - (np.cos(np.deg2rad(beta))**2) 
            - (np.cos(np.deg2rad(gamma))**2)
            + 2 * (np.cos(np.deg2rad(alpha))) * (np.cos(np.deg2rad(beta))) * (np.cos(np.deg2rad(gamma)))
        )
        return crystal_volume

    @staticmethod
    def calculate_dhkl(lattice_type, h, k, l, a, b, c, alpha, beta, gamma):
        """Calculate interplanar d-spacing based on lattice type"""
        
        sin_alpha = np.sin(np.deg2rad(alpha))
        sin_beta = np.sin(np.deg2rad(beta))
        sin_gamma = np.sin(np.deg2rad(gamma))
        cos_alpha = np.cos(np.deg2rad(alpha))
        cos_beta = np.cos(np.deg2rad(beta))
        cos_gamma = np.cos(np.deg2rad(gamma))
        
        lattice_type = str(lattice_type).lower().strip()
        
        # Cubic System
        if lattice_type in ["cubic", "c", "b", "bcc", "fcc", "f", "sc"]:
            dhkl = a / np.sqrt(h**2 + k**2 + l**2)
            return 1/dhkl
        
        # Tetragonal System
        elif lattice_type in ["tetragonal", "tet", "t"]:
            dhkl = (a * c) / np.sqrt((c**2 * (h**2 + k**2)) + (l*a)**2)
            return 1/dhkl
        
        # Hexagonal System
        elif lattice_type in ["hexagonal", "hcp", "h"]:
            dhkl = (np.sqrt(3) * (a * c)) / np.sqrt(
                (4*(c**2) * ((h**2) + (k**2) + (h*k))) + (3 * ((a*l)**2))
            )
            return 1/dhkl
        
        # Orthorhombic System
        elif lattice_type in ["orthorhombic", "o", "ortho"]:
            t = ((h**2)/(a**2)) + ((k**2)/(b**2)) + ((l**2)/(c**2))
            dhkl = 1 / np.sqrt(t)
            return 1/dhkl
        
        # Rhombohedral System
        elif lattice_type in ["rhombohedral", "r", "rh"]:
            cos_alpha = np.cos(np.deg2rad(alpha))
            sin_alpha = np.sin(np.deg2rad(alpha))
            nume = (a**2) * (1 - (3*(cos_alpha**2)) + (2*(cos_alpha**3)))
            denu = (((h**2) + (k**2) + (l**2))*(sin_alpha**2)) + ((2*((h*k) + (k*l) + (h*l)))*(cos_alpha**2)) - cos_alpha
            dhkl = np.sqrt(nume / denu)
            return 1/dhkl
        
        # Monoclinic System
        elif lattice_type in ["monoclinic", "m"]:
            cos_beta = np.cos(np.deg2rad(beta))
            sin_beta = np.sin(np.deg2rad(beta))
            t1 = ((h**2)/(a**2))
            t2 = ((k**2 * sin_beta**2) / (b**2))
            t3 = ((l**2)/(c**2))
            t4 = ((-2*h*l*cos_beta)/(a*c))
            t5 = (1/sin_beta**2)
            tot = t5 * (t1 + t2 + t3 + t4)
            dhkl = 1 / np.sqrt(tot)
            return 1/dhkl
        
        # Triclinic System (default)
        else:
            nume = 1 - (cos_alpha**2) - (cos_beta**2) - (cos_gamma**2) + (2*cos_alpha*cos_beta*cos_gamma)
            t1 = ((h**2)/(a**2))*(sin_alpha**2)
            t2 = ((k**2)/(b**2))*(sin_beta**2)
            t3 = ((l**2)/(c**2))*(sin_gamma**2)
            t4 = ((2*k*l)/(b*c))*(cos_alpha)
            t5 = ((2*h*l)/(a*c))*(cos_beta)
            t6 = ((2*h*k)/(a*b))*(cos_gamma)
            tot_denu = t1 + t2 + t3 + t4 + t5 + t6
            dhkl = np.sqrt(nume / tot_denu)
            return 1/dhkl


class TEMProperties:
    """Calculate TEM microscope properties"""
    
    def __init__(self):
        self.h = 6.63e-34
        self.e = 1.6e-19
        self.mo = 9.1e-31
        self.c = 3e8
        self.moc2 = self.mo * (self.c**2)
    
    def calculate_relativistic_wavelength(self, voltage_kv):
        """Calculate de Broglie wavelength of electrons"""
        voltage = voltage_kv * 1000
        self.ev = voltage * self.e
        nume = self.h * self.c
        denu = (self.e * voltage) * ((self.e * voltage) + (2 * self.mo * (self.c**2)))
        wavelength = nume / np.sqrt(denu)
        return wavelength
    
    def calculate_relativistic_factor(self):
        """Calculate relativistic correction factor"""
        factor = 1 + (self.ev / self.moc2)
        return factor
    
    def calculate_k_wave_vector(self, wavelength):
        """Calculate wave vector"""
        k = (2 * np.pi) / wavelength
        return k
    
    def calculate_electron_velocity(self):
        """Calculate electron velocity at given accelerating voltage"""
        nume = np.sqrt(self.ev * (self.ev + 2 * self.moc2))
        denu = self.ev + self.moc2
        velocity = self.c * (nume / denu)
        return velocity
    
    def calculate_interaction_parameter(self, wavelength):
        """Calculate interaction parameter"""
        rel_mass = self.mo * self.calculate_relativistic_factor()
        nume = (2 * np.pi * rel_mass * self.e * wavelength)
        denu = self.h**2
        interaction_param = nume / denu
        return interaction_param


class StructureFileParser:
    """Parse crystal structure files"""
    
    @staticmethod
    def parse_wien2k_struct(file_content):
        """Parse WIEN2K .struct file format"""
        try:
            lines = file_content.split('\n')
            
            # Extract material name
            material_name = lines[0].split()[0] if lines else "Unknown"
            
            # Find lattice parameters
            lattice_params = None
            for i, line in enumerate(lines):
                if "MODE OF CAL" in line:
                    lattice_line = lines[i+1] if i+1 < len(lines) else ""
                    params = [float(x) for x in lattice_line.split() if x]
                    if len(params) >= 6:
                        # Convert from Bohr to nm
                        lattice_params = {
                            'a': (params[0] * 0.529177) / 10,
                            'b': (params[1] * 0.529177) / 10,
                            'c': (params[2] * 0.529177) / 10,
                            'alpha': params[3],
                            'beta': params[4],
                            'gamma': params[5]
                        }
                    break
            
            # Extract atoms
            atom_pattern = r'NONEQUIV.*?MULT=\s+(\d+)'
            atoms = []
            for match in re.finditer(atom_pattern, file_content):
                mult = int(match.group(1))
                atoms.append({'multiplicity': mult})
            
            return {
                'material': material_name,
                'lattice_params': lattice_params or {},
                'atoms': atoms,
                'success': True
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }


class GOptimization:
    """G Vector Optimization for EMCD"""
    
    def __init__(self):
        self.constants = Constants()
    
    def optimize_g_vector(self, lattice_params, g_range, voltage_kv):
        """Optimize G vector for maximum EMCD signal"""
        try:
            results = []
            
            # Generate G vectors in the specified range
            for h in range(-g_range, g_range + 1):
                for k in range(-g_range, g_range + 1):
                    for l in range(-g_range, g_range + 1):
                        if h == 0 and k == 0 and l == 0:
                            continue
                        
                        # Calculate d-spacing
                        dhkl = CrystalVolume.calculate_dhkl(
                            "cubic", h, k, l,
                            lattice_params.get('a', 1),
                            lattice_params.get('b', 1),
                            lattice_params.get('c', 1),
                            lattice_params.get('alpha', 90),
                            lattice_params.get('beta', 90),
                            lattice_params.get('gamma', 90)
                        )
                        
                        # Calculate G magnitude
                        g_mag = 1 / dhkl
                        
                        # Calculate TEM properties
                        tem = TEMProperties()
                        wavelength = tem.calculate_relativistic_wavelength(voltage_kv)
                        
                        # Simple EMCD signal estimation
                        signal = np.abs(np.sin(np.pi * g_mag * 0.01))  # Simplified
                        
                        results.append({
                            'h': h, 'k': k, 'l': l,
                            'd_spacing': float(dhkl),
                            'g_magnitude': float(g_mag),
                            'signal_intensity': float(signal)
                        })
            
            # Sort by signal intensity
            results.sort(key=lambda x: x['signal_intensity'], reverse=True)
            
            return {
                'success': True,
                'optimal_vectors': results[:10],  # Top 10
                'total_calculated': len(results)
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }
