"""
EMCD Web Application - Routes and API Endpoints
"""

from flask import Blueprint, render_template, request, jsonify, send_file
import os
import json
import re
from app.calculations.emcd_calculations import (
    CrystalVolume, TEMProperties, StructureFileParser, GOptimization, Constants
)

# Create blueprints
main_bp = Blueprint('main', __name__)
api_bp = Blueprint('api', __name__)

# ==================== Main Routes ====================

@main_bp.route('/')
def index():
    """Home page"""
    return render_template('index.html')

@main_bp.route('/g-optimizer')
def g_optimizer():
    """G optimization tool"""
    return render_template('g-optimizer.html')

@main_bp.route('/file-browser')
def file_browser():
    """File browser utility"""
    return jsonify({'message': 'File browser coming soon'})

# ==================== API Routes ====================

@api_bp.route('/upload-structure', methods=['POST'])
def upload_structure():
    """Upload and parse structure file"""
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No file selected'}), 400
        
        if not file.filename.endswith('.struct'):
            return jsonify({'success': False, 'error': 'Only .struct files supported'}), 400
        
        # Read file content
        content = file.read().decode('utf-8', errors='ignore')
        
        # Parse structure file
        result = parse_wien2k_structure(content)
        
        if not result['success']:
            return jsonify(result), 400
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


def parse_wien2k_structure(content):
    """Parse WIEN2K structure file format"""
    try:
        lines = content.split('\n')
        
        # Get material name from first line
        material_name = lines[0].strip().split()[0] if lines[0].strip() else 'Unknown'
        
        # Find lattice type and inequivalent atoms
        lattice_type = 'Cubic'
        inequivalent_atoms = 1
        
        for line in lines:
            if 'NONEQUIV' in line:
                parts = line.split(':')
                if len(parts) > 1:
                    atom_info = parts[1].strip()
                    # Extract inequivalent atoms number (usually at end)
                    numbers = [int(s) for s in atom_info.split() if s.isdigit()]
                    if numbers:
                        inequivalent_atoms = numbers[-1]
                    # Lattice type is first word in line
                    lattice_type_match = line.split()[0]
                    if lattice_type_match.upper() == 'P':
                        # Read next non-empty line for actual lattice type
                        if 'LATTICE' in line:
                            # Format: "P   LATTICE,NONEQUIV.ATOMS:  2"
                            # Extract first word after "LATTICE"
                            if 'NONEQUIV' in line:
                                parts = line.split('LATTICE')
                                if len(parts) > 1:
                                    next_part = parts[0].split()
                                    if len(next_part) > 0 and next_part[0] != 'P':
                                        lattice_type = next_part[0]
                break
        
        # Determine lattice type from lattice parameters
        lattice_params = [0.287, 0.287, 0.287, 90.0, 90.0, 90.0]
        lattice_set = False
        
        for i, line in enumerate(lines):
            if 'MODE OF CAL' in line and i + 1 < len(lines):
                param_line = lines[i + 1].strip().split()
                if len(param_line) >= 6:
                    try:
                        # Values are in Angstrom (from file), convert to nm (/10)
                        a = float(param_line[0]) / 10.0
                        b = float(param_line[1]) / 10.0
                        c = float(param_line[2]) / 10.0
                        alpha = float(param_line[3])
                        beta = float(param_line[4])
                        gamma = float(param_line[5])
                        
                        lattice_params = [round(a, 6), round(b, 6), round(c, 6), 
                                        round(alpha, 2), round(beta, 2), round(gamma, 2)]
                        lattice_set = True
                        
                        # Determine lattice type from parameters
                        tolerance_length = 0.001  # nm tolerance
                        tolerance_angle = 0.5  # degree tolerance
                        
                        if abs(a - b) < tolerance_length and abs(b - c) < tolerance_length and \
                           abs(alpha - 90) < tolerance_angle and abs(beta - 90) < tolerance_angle and abs(gamma - 90) < tolerance_angle:
                            lattice_type = 'Cubic'
                        elif abs(alpha - 90) < tolerance_angle and abs(beta - 90) < tolerance_angle and abs(gamma - 120) < tolerance_angle:
                            lattice_type = 'Hexagonal'
                        elif abs(a - b) < tolerance_length and abs(alpha - 90) < tolerance_angle and abs(beta - 90) < tolerance_angle and abs(gamma - 90) < tolerance_angle:
                            lattice_type = 'Tetragonal'
                        else:
                            lattice_type = 'Triclinic'
                    except:
                        pass
                break
        
        # Extract atom information
        atom_names = []
        atom_z_numbers = []
        
        for line in lines:
            if 'NPT=' in line:
                parts = line.split()
                atom_symbol = parts[0].strip()
                if atom_symbol:
                    atom_names.append(atom_symbol)
                # Find Z number (atomic number)
                if 'Z:' in line:
                    z_part = line.split('Z:')
                    if len(z_part) > 1:
                        z_str = z_part[1].strip().split()[0]
                        try:
                            atom_z_numbers.append(int(float(z_str)))
                        except:
                            pass
        
        return {
            'success': True,
            'material_name': material_name,
            'lattice_type': lattice_type,
            'inequivalent_atoms': inequivalent_atoms,
            'lattice_a': lattice_params[0],
            'lattice_b': lattice_params[1],
            'lattice_c': lattice_params[2],
            'alpha': lattice_params[3],
            'beta': lattice_params[4],
            'gamma': lattice_params[5],
            'atom_names': atom_names,
            'atom_z_numbers': atom_z_numbers
        }
        
    except Exception as e:
        return {'success': False, 'error': f'Failed to parse structure file: {str(e)}'}


@api_bp.route('/calculate-volume', methods=['POST'])
def calculate_volume():
    """Calculate crystal volume"""
    try:
        data = request.json
        
        volume = CrystalVolume.calculate_crystal_volume(
            a=data['a'],
            b=data['b'],
            c=data['c'],
            alpha=data['alpha'],
            beta=data['beta'],
            gamma=data['gamma']
        )
        
        return jsonify({
            'success': True,
            'volume': float(volume),
            'volume_angstrom_cubed': float(volume * 1e30)
        })
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400


@api_bp.route('/calculate-dhkl', methods=['POST'])
def calculate_dhkl():
    """Calculate d-spacing"""
    try:
        data = request.json
        
        dhkl = CrystalVolume.calculate_dhkl(
            lattice_type=data['lattice_type'],
            h=int(data['h']),
            k=int(data['k']),
            l=int(data['l']),
            a=float(data['a']),
            b=float(data['b']),
            c=float(data['c']),
            alpha=float(data['alpha']),
            beta=float(data['beta']),
            gamma=float(data['gamma'])
        )
        
        return jsonify({
            'success': True,
            'd_spacing': float(dhkl),
            'd_spacing_angstrom': float(dhkl * 1e10),
            'miller_indices': f"({data['h']}{data['k']}{data['l']})"
        })
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400


@api_bp.route('/calculate-tem-properties', methods=['POST'])
def calculate_tem_properties():
    """Calculate TEM electron properties"""
    try:
        data = request.json
        voltage_kv = float(data['voltage'])
        
        tem = TEMProperties()
        wavelength = tem.calculate_relativistic_wavelength(voltage_kv)
        tem.ev = voltage_kv * 1000 * tem.e  # Update for subsequent calculations
        
        rel_factor = tem.calculate_relativistic_factor()
        rel_mass = tem.mo * rel_factor
        velocity = tem.calculate_electron_velocity()
        interaction = tem.calculate_interaction_parameter(wavelength)
        k_vector = tem.calculate_k_wave_vector(wavelength)
        
        return jsonify({
            'success': True,
            'voltage_kv': float(voltage_kv),
            'wavelength_m': float(wavelength),
            'wavelength_angstrom': float(wavelength * 1e10),
            'wavelength_pm': float(wavelength * 1e12),
            'relativistic_factor': float(rel_factor),
            'electron_velocity_m_s': float(velocity),
            'velocity_percent_c': float((velocity / tem.c) * 100),
            'relativistic_mass_kg': float(rel_mass),
            'wave_vector': float(k_vector),
            'interaction_parameter': float(interaction)
        })
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400


@api_bp.route('/optimize-g-vector', methods=['POST'])
def optimize_g_vector():
    """Optimize G vector for EMCD"""
    try:
        data = request.json
        
        lattice_params = {
            'a': float(data['a']),
            'b': float(data['b']),
            'c': float(data['c']),
            'alpha': float(data['alpha']),
            'beta': float(data['beta']),
            'gamma': float(data['gamma'])
        }
        
        g_range = int(data['g_range'])
        voltage = float(data['voltage'])
        
        optimizer = GOptimization()
        result = optimizer.optimize_g_vector(lattice_params, g_range, voltage)
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400


@api_bp.route('/get-physical-constants', methods=['GET'])
def get_constants():
    """Get physical constants"""
    try:
        const = Constants()
        return jsonify({
            'success': True,
            'constants': {
                'electron_charge': float(const.Electron_Charge),
                'planck_constant': float(const.Plank_Constant),
                'speed_of_light': float(const.Velocity_of_Light),
                'bohr_radius': float(const.Bohr_Radius),
                'electron_mass': float(const.Electron_Rest_Mass),
                'bohr_magneton': float(const.Bohr_Magneton),
                'avogadro_number': float(const.Avagadro_Number),
                'fine_structure_constant': 1/137.036
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400


@api_bp.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'operational',
        'version': '1.0.0',
        'name': 'EMCD Web Application'
    })
