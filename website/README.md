# EMCD Web Application - README

## 🚀 EMCD Web Application

A professional, interactive web-based application for Electron Microscopy Circular Dichroism (EMCD) calculations and crystal structure analysis.

### ✨ Features

- **Crystal Structure Calculator**: Calculate volumes, d-spacing, and lattice parameters
- **G-Vector Optimizer**: Find optimal diffraction vectors for EMCD experiments
- **TEM Properties Calculator**: Compute electron microscopy properties and relativistic corrections
- **Professional UI**: Clean, modern, responsive design
- **Scientific Calculations**: Based on NumPy and peer-reviewed physics algorithms
- **File Upload Support**: Load WIEN2K crystal structure files
- **Export Results**: Download calculations as CSV files

### 📋 System Requirements

- Python 3.7 or higher
- Windows, macOS, or Linux
- Modern web browser (Chrome, Firefox, Safari, Edge)

### 🔧 Installation

1. **Navigate to the website directory**:
```bash
cd website
```

2. **Create a virtual environment** (recommended):
```bash
python -m venv venv
```

3. **Activate the virtual environment**:

**Windows**:
```bash
venv\Scripts\activate
```

**macOS/Linux**:
```bash
source venv/bin/activate
```

4. **Install dependencies**:
```bash
pip install -r requirements.txt
```

### 🌐 Running the Application

From the `website` directory with activated virtual environment:

```bash
python run.py
```

The application will be available at: **http://localhost:5000**

### 📚 Usage

#### 1. **Crystal Calculator**
- Input lattice parameters (a, b, c, α, β, γ)
- Choose crystal system type
- Calculate volumes and d-spacing for specific Miller indices

#### 2. **G-Vector Optimizer**
- Configure crystal lattice parameters
- Set acceleration voltage (60-1000 kV)
- Define search range for G-vectors
- View top 10 optimal vectors with signal intensities

#### 3. **TEM Properties**
- Select microscope acceleration voltage
- Automatically calculates:
  - De Broglie wavelength
  - Electron velocity
  - Relativistic correction factors
  - Wave vectors
  - Interaction parameters

### 🎯 Crystal Systems Supported

- Cubic (SC, BCC, FCC)
- Tetragonal
- Hexagonal
- Orthorhombic
- Rhombohedral
- Monoclinic
- Triclinic

### 📊 Calculations

All calculations are based on:
- Classical crystallography (d-spacing formula)
- Relativistic quantum mechanics (electron properties)
- TEM physics (interaction parameters)
- peer-reviewed scientific literature

### 🗂️ Project Structure

```
website/
├── app/
│   ├── __init__.py                 # Flask app factory
│   ├── routes.py                   # API endpoints
│   ├── calculations/
│   │   └── emcd_calculations.py   # Physics calculations
│   ├── templates/
│   │   ├── index.html             # Home page
│   │   ├── calculator.html        # Crystal calculator
│   │   ├── optimizer.html         # G-vector optimizer
│   │   └── properties.html        # TEM properties
│   └── static/
│       ├── css/
│       │   └── style.css          # Professional styling
│       └── js/
│           ├── main.js            # Utility functions
│           ├── calculator.js      # Calculator logic
│           ├── optimizer.js       # Optimizer logic
│           └── properties.js      # Properties logic
├── uploads/                        # File uploads directory
├── run.py                         # Application entry point
├── config.py                      # Configuration
└── requirements.txt               # Python dependencies
```

### 🔌 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/calculate-volume` | Calculate crystal volume |
| POST | `/api/calculate-dhkl` | Calculate d-spacing |
| POST | `/api/calculate-tem-properties` | Calculate TEM properties |
| POST | `/api/optimize-g-vector` | Optimize G-vectors |
| POST | `/api/upload-structure` | Upload crystal structure file |
| GET | `/api/get-physical-constants` | Retrieve physical constants |
| GET | `/api/health` | Health check |

### 🎨 Features

**Professional UI**:
- Responsive design (mobile, tablet, desktop)
- Dark/light color scheme
- Smooth animations and transitions
- Intuitive navigation
- Real-time form validation

**User Experience**:
- Interactive forms with helpful hints
- Real-time calculations
- Clear result presentation
- Export functionality (CSV)
- Error handling and user feedback

### ⚙️ Configuration

Edit `config.py` to customize:
- Server host and port
- Upload folder location
- Maximum file size
- Application settings

### 🐛 Troubleshooting

**Port already in use**:
```bash
python run.py --port 8000
```

**Module not found errors**:
```bash
pip install -r requirements.txt --upgrade
```

**Permission denied on Linux/Mac**:
```bash
chmod +x run.py
```

### 📦 Deployment

For production deployment:

1. **Install Gunicorn**:
```bash
pip install gunicorn
```

2. **Run with Gunicorn**:
```bash
gunicorn -w 4 -b 0.0.0.0:5000 run:app
```

3. **Use a reverse proxy** (Nginx/Apache) for SSL and load balancing

### 📝 Notes

- All calculations are performed server-side for accuracy
- Results are displayed with appropriate significant figures
- Export functionality available in CSV format
- No data is stored permanently (calculations are stateless)

### 👨‍💻 Development

For development modifications:
- Edit templates in `app/templates/`
- Update styles in `app/static/css/`
- Modify JavaScript in `app/static/js/`
- Add new calculations in `app/calculations/`
- Create new routes in `app/routes.py`

### 📄 License

This application is provided as-is for research and educational purposes.

### 🤝 Support

For issues or questions:
1. Check the documentation page in the application
2. Review calculation methods in code comments
3. Verify input parameters are in correct units

### 🔬 Scientific References

Calculations are based on:
- International Tables for Crystallography
- Transmission Electron Microscopy (TEM) Physics
- Electron Optics and Electron Microscopy
- Relativistic Quantum Mechanics

---

**Version**: 1.0.0  
**Last Updated**: January 2026  
**Built with**: Flask, NumPy, HTML5, CSS3, JavaScript
