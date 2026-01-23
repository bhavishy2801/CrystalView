# 🚀 EMCD Web Application - Quick Start Guide

## Getting Started in 5 Minutes

### Step 1: Navigate to Website Folder
```powershell
cd "C:\Users\husain\OneDrive\Desktop\dc project\EMCD_GUI\website"
```

### Step 2: Create Virtual Environment
```powershell
python -m venv venv
```

### Step 3: Activate Virtual Environment

**Windows**:
```powershell
.\venv\Scripts\Activate.ps1
```

If you get an execution policy error, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Step 4: Install Dependencies
```powershell
pip install -r requirements.txt
```

### Step 5: Run the Application
```powershell
python run.py
```

### Step 6: Open in Browser
Navigate to: **http://localhost:5000**

---

## 🎯 What You Can Do

### 📊 Crystal Calculator
1. Go to **Calculator** tab
2. Input your lattice parameters (a, b, c, α, β, γ)
3. Choose between:
   - **Volume Calculator**: Get crystal volume
   - **D-Spacing Calculator**: Calculate interplanar spacing for any (hkl)

**Supported Crystal Systems**:
- Cubic
- Tetragonal
- Hexagonal
- Orthorhombic
- Rhombohedral
- Monoclinic
- Triclinic

### ⚡ G-Vector Optimizer
1. Go to **Optimizer** tab
2. Set crystal lattice parameters
3. Select acceleration voltage (60-1000 kV)
4. Choose search range for G-vectors
5. Click **Optimize** to find best vectors for EMCD
6. **Export Results** as CSV file

### 🔭 TEM Properties
1. Go to **TEM Properties** tab
2. Select microscope voltage
3. Automatically calculates:
   - De Broglie wavelength
   - Electron velocity
   - Relativistic factors
   - Wave vectors
   - Interaction parameters
4. Export results for your research

---

## 📂 Website Structure

```
website/
├── app/                          # Flask application
│   ├── static/                   # CSS & JavaScript
│   │   ├── css/style.css
│   │   └── js/
│   │       ├── main.js
│   │       ├── calculator.js
│   │       ├── optimizer.js
│   │       └── properties.js
│   ├── templates/                # HTML pages
│   │   ├── index.html
│   │   ├── calculator.html
│   │   ├── optimizer.html
│   │   └── properties.html
│   ├── calculations/             # Physics calculations
│   │   └── emcd_calculations.py
│   ├── routes.py                 # API endpoints
│   └── __init__.py
├── uploads/                      # File uploads
├── run.py                        # Start server
├── config.py                     # Configuration
├── requirements.txt              # Dependencies
└── README.md                     # Full documentation
```

---

## 🔧 Troubleshooting

### Issue: "pip is not recognized"
**Solution**: Make sure Python is installed and added to PATH
```powershell
python --version
```

### Issue: "Module not found"
**Solution**: Reinstall dependencies
```powershell
pip install -r requirements.txt --upgrade
```

### Issue: "Port 5000 already in use"
**Solution**: Use different port
```powershell
# Edit run.py and change port = 8000
python run.py
```

### Issue: "Connection refused"
**Solution**: Make sure Flask is running
- Check that you see `Running on http://localhost:5000`
- Make sure virtual environment is activated

---

## 💡 Usage Examples

### Example 1: Calculate Crystal Volume
```
Lattice Parameters:
a = 2.867 nm
b = 2.867 nm
c = 2.867 nm
α = β = γ = 90°

Result: Volume ≈ 23.55 nm³
```

### Example 2: Calculate D-Spacing
```
Crystal System: Cubic
Miller Indices: (100)
Lattice Parameter: a = 2.867 nm

Result: d-spacing ≈ 2.867 Å
```

### Example 3: TEM Properties
```
Acceleration Voltage: 100 kV

Results:
- Wavelength: 3.7 pm
- Velocity: 165,000 km/s
- Relativistic Factor: 1.196
```

---

## 📚 Learn More

- **Full Documentation**: See README.md
- **API Reference**: Check /api/health for endpoints
- **Physics**: See code comments in emcd_calculations.py

---

## 🎓 About the Science

This web application implements:

1. **Crystal Calculations**
   - Uses generalized d-spacing formulas for all 7 crystal systems
   - Based on International Tables for Crystallography

2. **TEM Properties**
   - Relativistic electron physics
   - De Broglie wavelength calculations
   - Interaction parameters for electron-matter interactions

3. **G-Vector Optimization**
   - Searches reciprocal space for optimal diffraction conditions
   - Estimates EMCD signal intensity
   - Provides top candidates for experiments

---

## 🚀 Next Steps

1. ✅ Run the application (python run.py)
2. ✅ Try the calculator with your crystal data
3. ✅ Use the optimizer for experimental planning
4. ✅ Export results for your publications
5. ✅ Deploy on a server for team access

---

**Enjoy using EMCD Suite! 🔬⚛️**
