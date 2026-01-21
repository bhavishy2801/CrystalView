/* Calculator Page JavaScript */

async function calculateVolume(event) {
    event.preventDefault();
    
    if (!validateForm('volumeForm')) return;
    
    const data = {
        a: parseFloat(document.getElementById('volA').value),
        b: parseFloat(document.getElementById('volB').value),
        c: parseFloat(document.getElementById('volC').value),
        alpha: parseFloat(document.getElementById('volAlpha').value),
        beta: parseFloat(document.getElementById('volBeta').value),
        gamma: parseFloat(document.getElementById('volGamma').value)
    };
    
    try {
        setLoading('button[type="submit"]', true);
        const result = await apiCall('/calculate-volume', 'POST', data);
        
        if (result.success) {
            document.getElementById('resultVolNm3').textContent = formatNumber(result.volume);
            document.getElementById('resultVolAng3').textContent = formatNumber(result.volume_angstrom_cubed);
            document.getElementById('volumeResults').classList.remove('hidden');
            showAlert('✓ Volume calculated successfully', 'success');
        } else {
            showAlert('Error: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    } finally {
        setLoading('button[type="submit"]', false);
    }
}

async function calculateDhkl(event) {
    event.preventDefault();
    
    if (!validateForm('dhklForm')) return;
    
    const data = {
        lattice_type: document.getElementById('latticeType').value,
        h: parseInt(document.getElementById('h').value),
        k: parseInt(document.getElementById('k').value),
        l: parseInt(document.getElementById('l').value),
        a: parseFloat(document.getElementById('dhklA').value),
        b: parseFloat(document.getElementById('dhklB').value),
        c: parseFloat(document.getElementById('dhklC').value),
        alpha: parseFloat(document.getElementById('dhklAlpha').value),
        beta: parseFloat(document.getElementById('dhklBeta').value),
        gamma: parseFloat(document.getElementById('dhklGamma').value)
    };
    
    try {
        setLoading('button[type="submit"]', true);
        const result = await apiCall('/calculate-dhkl', 'POST', data);
        
        if (result.success) {
            document.getElementById('resultMillerIndices').textContent = result.miller_indices;
            document.getElementById('resultDhklNm').textContent = formatNumber(result.d_spacing);
            document.getElementById('resultDhklAng').textContent = formatNumber(result.d_spacing_angstrom);
            document.getElementById('dhklResults').classList.remove('hidden');
            showAlert('✓ D-spacing calculated successfully', 'success');
        } else {
            showAlert('Error: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    } finally {
        setLoading('button[type="submit"]', false);
    }
}
