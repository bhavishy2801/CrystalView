# CrystalView

CrystalView is an Electron Microscopy Circular Dichroism (EMCD) application for exploring crystal structures, loading WIEN2K `.struct` files, and running G-optimization calculations for EMCD workflows.

This repository contains two closely related user experiences:

- A Python desktop application built with `wxPython`
- A modern React + Electron desktop application in `website/`

Both versions share the same scientific purpose: help you inspect crystal structure data, configure beam and lattice parameters, calculate optimized G-vectors, and visualize results in a practical workflow.

## Overview

CrystalView is designed for researchers and students working with crystal structure data and EMCD analysis. The project focuses on:

- Loading and inspecting structure files
- Setting lattice, beam, and atom parameters
- Performing G-optimization calculations
- Reviewing results, extinction distances, and partial structure factor data
- Visualizing thickness-dependent plots
- Exporting or saving the generated outputs

The desktop UI emphasizes a workflow that moves from structure import to parameter setup to results analysis. The web UI provides the same workflow in a more modern interface, packaged with Electron for desktop use.

## Key Features

- `.struct` file support for WIEN2K-style crystal structure input
- Step-by-step G-optimization workflow
- Atom configuration editing, including multiplicity and coordinate management
- Calculation of EMCD-related quantities such as:
  - crystal volume
  - interplanar spacing `d(hkl)`
  - Lobato scattering factors
  - Fourier components
  - extinction distance
  - partial structure factors
- Results tables and sortable outputs
- Thickness-dependent plot generation
- File browser and text/image preview in the Python desktop app
- Responsive React-based UI in the Electron app
- Packaging support for desktop distribution through Electron Builder

## Repository Layout

```text
CrystalView/
├── main.py                     # Python desktop entry point
├── EMCD_GUI_beta.py            # Primary wxPython desktop window
├── backend/                    # Physics and calculation modules
├── frontend/                   # Python UI theming and menus
├── data/                       # Example structure files
├── docs/                       # Project documentation
└── website/                    # React + Electron desktop application
```

### Main Directories

- `backend/`: scientific calculations, structure loading, constants, and G-optimization support
- `frontend/`: Python desktop UI theme, menus, and layout helpers
- `data/Example_Structure_File/`: sample `.struct` files you can use for testing
- `website/`: React frontend, Electron wrapper, UI components, and Vite build setup

## Application Variants

### 1. Python Desktop Application

The Python version is the original EMCD GUI and is launched through `main.py`.

It provides:

- a file browser
- a rich text preview panel
- a status bar menu with calculation tools
- the original wxPython-based EMCD workflow

### 2. React + Electron Desktop Application

The `website/` folder contains the newer UI built with React, Vite, and Electron.

It provides:

- a more modern interface
- a guided calculation wizard
- result and plot modal windows
- browser-style navigation inside the app
- a desktop package through Electron

## Getting Started

Choose the application you want to run.

## Python Desktop App

### Requirements

- Python 3.9 or newer is recommended
- `wxPython`
- `numpy`
- `matplotlib`

Depending on your system, `wxPython` may require additional OS packages.

### Run the App

From the repository root:

```bash
python main.py
```

### What You Will See

- A left-side directory browser
- A right-side text viewer for `.py`, `.struct`, and `.txt` files
- A status bar with a `CALCULATIONS` button and an `EXIT` button
- The EMCD calculation menus and workflow

## React + Electron App

The modern desktop frontend lives in the `website/` directory.

### Requirements

- Node.js 18 or newer
- npm

### Install Dependencies

```bash
cd website
npm install
```

### Development Mode

Run the Vite dev server and Electron shell together:

```bash
npm run dev
```

This launches the React UI in development mode and opens Electron connected to the local dev server.

### Production Build

Build the frontend for production:

```bash
npm run build
```

### Launch the Desktop App

After building, start the Electron app:

```bash
npm start
```

### Package a Desktop Installer

Create a distributable build:

```bash
npm run dist
```

The packaged output is written to the `release/` directory.

## Typical Workflow

### Python Desktop App Workflow

1. Open the application with `python main.py`
2. Browse the directory tree
3. Open `.struct` or other supported files for review
4. Use the `CALCULATIONS` status-bar button to open EMCD tools
5. Load or enter structure information
6. Configure lattice, beam, and atom parameters
7. Run the optimization and inspect the results

### React + Electron Workflow

1. Start the app with `npm run dev` or `npm start`
2. Click `CALCULATE` to open the optimization flow
3. Upload a WIEN2K `.struct` file
4. Move through the setup steps:
   - structure file upload
   - parameter configuration
   - atom configuration
   - coordinate review
5. Calculate the optimized G-vector set
6. Review the result table
7. Open the plot modal to inspect thickness-dependent curves

## Supported File Types

The desktop file browser and workflow are primarily centered on WIEN2K structure files.

Common supported inputs include:

- `.struct` for crystal structure data
- `.txt` for plain text notes or supporting data
- `.py` for source code inspection in the Python desktop app
- `.png`, `.jpeg` for image preview in the Python desktop app

Example structure files are provided in:

- `data/Example_Structure_File/BaFe12O19.struct`
- `data/Example_Structure_File/FeGe.struct`

## Scientific Functionality

CrystalView implements the calculations needed for EMCD-oriented crystal analysis. The codebase includes support for:

- general crystal volume calculations
- `d(hkl)` computation across crystal systems
- Lobato scattering factor evaluation
- Fourier component generation
- G-optimization for candidate reflection vectors
- extinction distance estimation
- partial structure factor analysis for magnetic atoms
- thickness-dependent plotting of results

These calculations are organized across the `backend/` modules in the Python application and mirrored by utility logic in the React app.

## UI Notes

### Python Desktop App

- Uses `wxPython` for native desktop controls
- Provides a left directory tree and a right rich-text viewing pane
- Includes a status-bar menu for calculation actions
- Uses project-specific styling from `frontend/ui_theme.py`

### React + Electron App

- Uses React components for the workflow UI
- Uses a top navbar for Home and Back navigation
- Uses modal dialogs for G-optimization steps and plot generation
- Uses Vite for fast local development and production builds

## Project Structure Details

### Python Side

- `main.py`: entry point for the classic desktop app
- `EMCD_GUI_beta.py`: main window and app shell
- `backend/Load_structure/`: structure parsing and import utilities
- `backend/G_Optimization/`: G-optimization and results display logic
- `backend/Volume_dhkl/`: volume and interplanar distance calculations
- `backend/TEM_Properties/`: TEM-related physical parameter logic
- `backend/Physics_Constans/`: physical constants used by the calculations
- `backend/Lobato_Constants/`: scattering factor parameter data
- `frontend/`: theming, menu creation, and shared UI helpers

### Web Side

- `website/src/App.jsx`: top-level React application state and workflow
- `website/src/components/`: UI components, modals, screens, and header
- `website/src/utils/`: calculation helpers and chart rendering utilities
- `website/electron/main.js`: Electron bootstrap for the desktop shell
- `website/index.html`: Vite entry HTML
- `website/package.json`: Node scripts and package configuration

## Build and Release

### Web Application

- `npm run dev`: run the React app with Electron during development
- `npm run build`: create production frontend assets
- `npm start`: launch Electron against the production build
- `npm run dist`: build and package the desktop installer

### Desktop Python Application

The Python app is launched directly from source with `python main.py`. If you want to distribute it, you will need to create your own packaging setup for your environment.

## Troubleshooting

### `wxPython` is missing

If the Python app fails to start with an import error for `wx`, install `wxPython` into the Python environment you are using.

### Electron app will not start

If `npm start` fails, make sure you have already built the frontend with `npm run build` and that the `website/dist/` directory exists.

### `npm run dev` opens Electron but shows a blank window

- Confirm the Vite dev server is running on `http://localhost:5173`
- Check that the browser window is allowed to load local content
- Reinstall dependencies with `npm install` if the frontend packages are missing

### Build succeeds but the app looks incorrect

- Clear browser cache or restart Electron
- Rebuild the app with `npm run build`
- Verify that the files in `website/src/` were not modified unexpectedly

### Structure file parsing fails

- Ensure the file is a valid WIEN2K `.struct` file
- Try one of the example files in `data/Example_Structure_File/`
- Verify the input file encoding if it came from another system

## Example Files

Try the included examples first if you want to confirm the application is working:

- `data/Example_Structure_File/BaFe12O19.struct`
- `data/Example_Structure_File/FeGe.struct`

## Contributing

If you extend CrystalView, keep changes focused and consistent with the current structure:

- update the Python and/or web UI where appropriate
- keep scientific calculations isolated in backend utilities
- prefer small, well-scoped commits
- verify behavior with a build or manual launch before opening a pull request

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).

## Credits

Original EMCD GUI work by Devendra Singh Negi, Uppsala University, Sweden.

CrystalView retains and extends the EMCD workflow with both the classic Python desktop application and the newer React + Electron frontend.