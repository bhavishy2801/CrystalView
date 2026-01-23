/* TEM Properties Page JavaScript */

async function calculateTEMProperties(event) {
    event.preventDefault();
    
    const voltage = document.getElementById('temVoltage').value;
    
    try {
        setLoading('button[type="submit"]', true);
        const result = await apiCall('/calculate-tem-properties', 'POST', { voltage });
        
        if (result.success) {
            displayTEMResults(result);
            document.getElementById('temResults').classList.remove('hidden');
            showAlert('✓ TEM properties calculated successfully', 'success');
        } else {
            showAlert('Error: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    } finally {
        setLoading('button[type="submit"]', false);
    }
}

function displayTEMResults(result) {
    document.getElementById('wavelengthPm').textContent = formatNumber(result.wavelength_pm, 4);
    document.getElementById('wavelengthAng').textContent = formatNumber(result.wavelength_angstrom, 5);
    document.getElementById('wavelengthNm').textContent = formatNumber(result.wavelength_m * 1e9, 4);
    document.getElementById('velocity').textContent = formatNumber(result.electron_velocity_m_s, 2);
    document.getElementById('velocityPercent').textContent = formatNumber(result.velocity_percent_c, 2) + '%';
    document.getElementById('relFactor').textContent = formatNumber(result.relativistic_factor, 6);
    document.getElementById('relMass').textContent = formatNumber(result.relativistic_mass_kg * 1e30, 4);
    document.getElementById('waveVector').textContent = formatNumber(result.wave_vector, 4);
    document.getElementById('interactionParam').textContent = formatNumber(result.interaction_parameter, 4);
}

function updateVoltage() {
    // Can add real-time updates here if needed
}

function exportTEMResults() {
    const data = {};
    document.querySelectorAll('.result-item').forEach(item => {
        const label = item.querySelector('.result-label').textContent;
        const value = item.querySelector('.result-value').textContent;
        data[label] = value;
    });
    
    exportToCSV(data, 'tem_properties.csv');
    showAlert('✓ Results exported to CSV', 'success');
}

function resetTEM() {
    document.getElementById('temResults').classList.add('hidden');
    showAlert('Results cleared', 'info');
}
