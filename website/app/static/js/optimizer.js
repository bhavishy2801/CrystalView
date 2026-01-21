/* G-Vector Optimizer Page JavaScript */

async function optimizeGVector(event) {
    event.preventDefault();
    
    if (!validateForm('optimizeForm')) return;
    
    const data = {
        a: parseFloat(document.getElementById('optA').value),
        b: parseFloat(document.getElementById('optB').value),
        c: parseFloat(document.getElementById('optC').value),
        alpha: parseFloat(document.getElementById('optAlpha').value),
        beta: parseFloat(document.getElementById('optBeta').value),
        gamma: parseFloat(document.getElementById('optGamma').value),
        voltage: parseFloat(document.getElementById('optVoltage').value),
        g_range: parseInt(document.getElementById('optGRange').value)
    };
    
    try {
        setLoading('#optimizeBtn', true);
        const result = await apiCall('/optimize-g-vector', 'POST', data);
        
        if (result.success) {
            displayOptimizationResults(result.optimal_vectors);
            document.getElementById('optimizeResults').classList.remove('hidden');
            showAlert(`✓ Optimization complete! Calculated ${result.total_calculated} vectors.`, 'success');
        } else {
            showAlert('Error: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    } finally {
        setLoading('#optimizeBtn', false);
    }
}

function displayOptimizationResults(vectors) {
    const tbody = document.getElementById('resultsTable');
    tbody.innerHTML = '';
    
    vectors.forEach((vector, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td style="font-weight: 600;">(${vector.h},${vector.k},${vector.l})</td>
            <td>${formatNumber(vector.d_spacing * 1e10, 4)}</td>
            <td>${formatNumber(vector.g_magnitude, 4)}</td>
            <td><span style="background: linear-gradient(90deg, #10B981, #3B82F6); color: white; padding: 0.25rem 0.75rem; border-radius: 0.25rem; display: inline-block;">${formatNumber(vector.signal_intensity, 3)}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function exportResults() {
    const rows = document.getElementById('resultsTable').querySelectorAll('tr');
    const data = [];
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length > 0) {
            data.push({
                'Rank': cells[0].textContent,
                'Miller Indices': cells[1].textContent,
                'D-Spacing (Å)': cells[2].textContent,
                'G-Magnitude': cells[3].textContent,
                'Signal Intensity': cells[4].textContent
            });
        }
    });
    
    exportToCSV(data, 'g_optimization_results.csv');
    showAlert('✓ Results exported to CSV', 'success');
}

function resetOptimizer() {
    document.getElementById('optimizeResults').classList.add('hidden');
    document.getElementById('resultsTable').innerHTML = '';
    showAlert('Results cleared', 'info');
}
