# CrystalView Web - EMCD GUI

A React-based web application that mirrors the Python EMCD (Electron Microscopy Circular Dichroism) GUI application.

## Features

- **Structure File Parsing**: Upload WIEN2K structure files (.struct) to analyze crystal structures
- **G-Optimization Calculator**: Calculate optimized G(hkl) vectors for EMCD experimentation
- **Results Display**: View and sort Fourier components (Vg), extinction distances, phases, and partial structure factors
- **Export Data**: Save calculation results to CSV files

## Getting Started

### Prerequisites

- Node.js (v18 or higher) - Download from https://nodejs.org/
- npm (comes with Node.js)

### Installation

**If you don't have Node.js installed:**
1. Download Node.js from https://nodejs.org/ (LTS version recommended)
2. Run the installer and follow the instructions
3. Restart your terminal/VS Code after installation

1. Navigate to the website folder:
   ```bash
   cd website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run build
   npm start
   ```

4. Distribute (make an installer):
   ```bash
   npm run dist
   ```
   Then go to release and doublue-click the installer

## Usage

1. Click the **CALCULATIONS** button in the status bar
2. Upload a WIEN2K structure file (.struct)
3. Configure crystal and beam parameters
4. Set atom configurations (mark magnetic atoms)
5. Review atomic coordinates
6. Click **Calculate** to perform G-Optimization
7. View and export results

## Structure File Format

The application supports WIEN2K structure files (.struct) containing:
- Material name
- Lattice type and parameters
- Atomic positions and multiplicities
- Atomic numbers (Z)

## Physics Implementation

This web application implements the same physics calculations as the Python version:

- **Crystal Volume**: Generalized formula for any lattice type
- **d(hkl) Calculation**: Interplanar distance for all 7 crystal systems
- **Lobato Scattering Factors**: Electron scattering using Lobato fitting parameters
- **Fourier Components**: Crystal potential Vg calculation
- **Extinction Distance**: Based on Bragg angle and scattering factor
- **Partial Structure Factor**: For magnetic atoms with spin alignment

## Author

Based on the original Python application by **Devendra Singh Negi, Uppsala University, Sweden**

## License

MIT License
