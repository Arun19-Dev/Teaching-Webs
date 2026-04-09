// ====================================
// HTML Input Tags Learning - JavaScript
// ====================================

const API_URL = 'http://localhost:3000/api';

// Track click counts
let buttonClickCount = 0;
let imageClickCoords = { x: 0, y: 0 };

// ====================================
// Toast Notification System
// ====================================

function showToast(message, isError = false) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : ''}`;
    toast.innerHTML = `
        <span class="toast-icon">${isError ? '❌' : '✅'}</span>
        <span class="toast-message">${message}</span>
    `;
    container.appendChild(toast);

    // Remove toast after animation
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ====================================
// Update Display Functions
// ====================================

function updateResultDisplay(inputId, value) {
    const resultDiv = document.getElementById(`result-${inputId}`);
    if (resultDiv) {
        const valueSpan = resultDiv.querySelector('.result-value');
        if (valueSpan) {
            valueSpan.textContent = value || '(empty)';
            // Add animation
            resultDiv.style.animation = 'none';
            resultDiv.offsetHeight; // Trigger reflow
            resultDiv.style.animation = 'fadeIn 0.3s ease';
        }
    }
}

function updateRangeValue(input) {
    const display = document.getElementById('range-value-display');
    if (display) {
        display.textContent = input.value;
    }
}

// ====================================
// File Input Handler
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    // File input change handler
    const fileInput = document.getElementById('input-file');
    if (fileInput) {
        fileInput.addEventListener('change', function () {
            const fileName = this.files[0] ? this.files[0].name : 'No file chosen';
            document.getElementById('file-name').textContent = fileName;
        });
    }

    // Color input change handler
    const colorInput = document.getElementById('input-color');
    if (colorInput) {
        colorInput.addEventListener('input', function () {
            document.getElementById('color-value-display').textContent = this.value;
        });
    }

    // Calculator handlers
    const calcNum1 = document.getElementById('calc-num1');
    const calcNum2 = document.getElementById('calc-num2');

    const updateCalculation = () => {
        const num1 = parseFloat(calcNum1.value) || 0;
        const num2 = parseFloat(calcNum2.value) || 0;
        document.getElementById('calc-output').textContent = num1 + num2;
    };

    if (calcNum1 && calcNum2) {
        calcNum1.addEventListener('input', updateCalculation);
        calcNum2.addEventListener('input', updateCalculation);
    }

    // Meter input handler
    const meterInput = document.getElementById('input-meter-value');
    if (meterInput) {
        meterInput.addEventListener('input', function () {
            const meter = document.getElementById('meter-display');
            meter.value = this.value;
        });
    }

    // Progress input handler
    const progressInput = document.getElementById('input-progress-value');
    if (progressInput) {
        progressInput.addEventListener('input', function () {
            const progress = document.getElementById('progress-display');
            progress.value = this.value;
        });
    }

    // Load saved data on page load
    loadAllSavedData();
});

// ====================================
// API Functions
// ====================================

async function submitToAPI(inputType, inputName, value) {
    try {
        const response = await fetch(`${API_URL}/submit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                inputType,
                inputName,
                value,
                timestamp: new Date().toISOString()
            })
        });

        const data = await response.json();

        if (data.success) {
            showToast(`${inputType} submitted successfully!`);
            return data;
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        console.error('Submit error:', error);
        showToast(`Error: ${error.message}`, true);
        throw error;
    }
}

async function loadAllSavedData() {
    try {
        const response = await fetch(`${API_URL}/data`);
        const data = await response.json();

        if (data.success && data.data) {
            // Update all result displays with the latest values
            for (const inputType in data.data) {
                const submissions = data.data[inputType];
                if (submissions.length > 0) {
                    // Get the latest submission for each unique inputName
                    const latestByName = {};
                    submissions.forEach(sub => {
                        if (!latestByName[sub.inputName] || sub.id > latestByName[sub.inputName].id) {
                            latestByName[sub.inputName] = sub;
                        }
                    });

                    // Update displays
                    for (const inputName in latestByName) {
                        updateResultDisplay(inputName, latestByName[inputName].value);
                    }
                }
            }
        }
    } catch (error) {
        console.error('Error loading saved data:', error);
    }
}

// ====================================
// Submit Handlers
// ====================================

async function submitInput(inputType, inputId, isCheckbox = false) {
    const input = document.getElementById(inputId);
    if (!input) return;

    let value;
    if (isCheckbox) {
        value = input.checked ? 'Checked ✓' : 'Unchecked ✗';
    } else {
        value = input.value;
    }

    try {
        await submitToAPI(inputType, inputId, value);
        updateResultDisplay(inputId, value);
    } catch (error) {
        // Error already handled in submitToAPI
    }
}

async function submitRadio(inputType, groupName) {
    const selected = document.querySelector(`input[name="${groupName}"]:checked`);
    const value = selected ? selected.value : 'None selected';

    try {
        await submitToAPI(inputType, groupName, value);
        updateResultDisplay(groupName, value);
    } catch (error) {
        // Error already handled
    }
}

async function submitFile(inputType, inputId) {
    const input = document.getElementById(inputId);
    if (!input || !input.files[0]) {
        showToast('Please select a file first', true);
        return;
    }

    const file = input.files[0];
    const value = `${file.name} (${formatFileSize(file.size)})`;

    try {
        await submitToAPI(inputType, inputId, value);
        updateResultDisplay(inputId, value);
    } catch (error) {
        // Error already handled
    }
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

async function submitMeter(inputType, inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    const value = `${input.value}%`;

    try {
        await submitToAPI(inputType, inputId, value);
        updateResultDisplay(inputId, value);
    } catch (error) {
        // Error already handled
    }
}

async function submitProgress(inputType, inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    const value = `${input.value}%`;

    try {
        await submitToAPI(inputType, inputId, value);
        updateResultDisplay(inputId, value);
    } catch (error) {
        // Error already handled
    }
}

async function submitOutput(inputType, outputId) {
    const output = document.getElementById(outputId);
    if (!output) return;

    const num1 = document.getElementById('calc-num1').value;
    const num2 = document.getElementById('calc-num2').value;
    const value = `${num1} + ${num2} = ${output.textContent}`;

    try {
        await submitToAPI(inputType, outputId, value);
        updateResultDisplay(outputId, value);
    } catch (error) {
        // Error already handled
    }
}

// ====================================
// Button Handlers
// ====================================

function handleButtonClick() {
    buttonClickCount++;
    document.getElementById('click-counter').textContent = `Clicks: ${buttonClickCount}`;
}

async function submitButton(inputType, inputId) {
    const value = `Clicked ${buttonClickCount} times`;

    try {
        await submitToAPI(inputType, inputId, value);
        updateResultDisplay(inputId, value);
    } catch (error) {
        // Error already handled
    }
}

function recordSubmitClick() {
    showToast('Submit button clicked! (Form not actually submitted)');
}

function recordResetClick() {
    showToast('Reset button clicked! (Form not actually reset)');
}

function recordImageClick(event) {
    const rect = event.target.getBoundingClientRect();
    imageClickCoords.x = Math.round(event.clientX - rect.left);
    imageClickCoords.y = Math.round(event.clientY - rect.top);
    document.getElementById('image-coords').textContent =
        `Click coordinates: X=${imageClickCoords.x}, Y=${imageClickCoords.y}`;
}

async function submitImageInput(inputType, inputId) {
    const value = `Clicked at (${imageClickCoords.x}, ${imageClickCoords.y})`;

    try {
        await submitToAPI(inputType, inputId, value);
        updateResultDisplay(inputId, value);
    } catch (error) {
        // Error already handled
    }
}

// ====================================
// Clear All Data
// ====================================

async function clearAllData() {
    if (!confirm('Are you sure you want to clear all submitted data?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/data`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            // Reset all result displays
            document.querySelectorAll('.result-value').forEach(el => {
                el.textContent = '-';
            });

            // Reset counters
            buttonClickCount = 0;
            document.getElementById('click-counter').textContent = 'Clicks: 0';
            imageClickCoords = { x: 0, y: 0 };
            document.getElementById('image-coords').textContent = 'Click coordinates: -';

            showToast('All data cleared successfully!');
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        console.error('Clear error:', error);
        showToast(`Error: ${error.message}`, true);
    }
}

// ====================================
// Keyboard Navigation
// ====================================

document.addEventListener('keydown', (e) => {
    // Submit on Enter when input is focused (except textarea)
    if (e.key === 'Enter' && document.activeElement.tagName === 'INPUT') {
        const input = document.activeElement;
        const card = input.closest('.input-card');
        if (card) {
            const submitBtn = card.querySelector('.submit-btn');
            if (submitBtn) {
                e.preventDefault();
                submitBtn.click();
            }
        }
    }
});
