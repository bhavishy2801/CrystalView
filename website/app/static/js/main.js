/* Main JavaScript - Utility Functions */

const API_URL = '/api';

// Show/Hide Alert Messages
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');
    const alertClass = `alert alert-${type}`;
    const alertHTML = `
        <div class="${alertClass}">
            <span>${message}</span>
            <button onclick="this.parentElement.style.display='none'" style="background:none;border:none;cursor:pointer;font-size:1.2rem;">×</button>
        </div>
    `;
    alertContainer.innerHTML += alertHTML;
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        const alerts = alertContainer.querySelectorAll('.alert');
        if (alerts.length > 0) {
            alerts[0].remove();
        }
    }, 5000);
}

// Tab Switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }
    
    // Update button styles
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.style.color = 'var(--text-secondary)';
        btn.style.borderBottom = 'none';
    });
    
    event.target.style.color = 'var(--primary)';
    event.target.style.borderBottom = '2px solid var(--primary)';
}

// Format Numbers
function formatNumber(num, decimals = 6) {
    if (typeof num !== 'number') return '-';
    
    // For very small or very large numbers, use scientific notation
    if (Math.abs(num) < 0.0001 || Math.abs(num) > 1e6) {
        return num.toExponential(decimals);
    }
    
    return num.toFixed(decimals);
}

// Loading State
function setLoading(buttonSelector, isLoading = true) {
    const btn = document.querySelector(buttonSelector);
    if (!btn) return;
    
    if (isLoading) {
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner"></span> Processing...`;
    } else {
        btn.disabled = false;
        btn.innerHTML = btn.getAttribute('data-original-text') || 'Calculate';
    }
}

// Export to CSV
function exportToCSV(data, filename = 'results.csv') {
    const csv = convertToCSV(data);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

// Convert data to CSV
function convertToCSV(data) {
    if (Array.isArray(data)) {
        const headers = Object.keys(data[0]);
        const csv = [headers.join(',')];
        data.forEach(item => {
            csv.push(headers.map(h => item[h]).join(','));
        });
        return csv.join('\n');
    }
    
    // For object data
    const lines = [];
    Object.entries(data).forEach(([key, value]) => {
        lines.push(`${key},${value}`);
    });
    return lines.join('\n');
}

// API Call Helper
async function apiCall(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || 'An error occurred');
        }
        
        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Check if all required inputs are filled
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], select[required]');
    
    for (let input of inputs) {
        if (!input.value) {
            showAlert(`Please fill in ${input.labels[0].textContent}`, 'warning');
            return false;
        }
    }
    return true;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Save original button text for loading states
    document.querySelectorAll('button[type="submit"]').forEach(btn => {
        btn.setAttribute('data-original-text', btn.innerHTML);
    });
});
