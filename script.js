// --- 1. CONFIGURATION AND STATE ---

// Carbon Emission Factors (kg CO2e per unit)
const CARBON_FACTORS = {
    // Transport (per minute, estimated average)
    DRIVING: 0.05,        // 3 kg CO2e per hour (0.05 per min)

    // Food (per meal)
    BEEF: 3.5,            // High impact
    CHICKEN: 1.5,         // Medium impact
    VEGETARIAN: 0.5       // Low impact
};

// State Variable
let totalCarbonFootprint = 0; // Running total in kg CO2e

// Daily Target for Visualization
const DAILY_BUDGET_KG = 10; // Target goal for a "healthy" footprint

// --- 2. CORE LOGGING FUNCTION ---

/**
 * Calculates and logs the activity's carbon footprint.
 * @param {string} type - 'DRIVING' or 'MEAL'.
 * @param {string} value - The quantity (e.g., minutes) or meal type (e.g., 'BEEF').
 */
function logActivity(type, value) {
    let carbonEmitted = 0;
    const numericValue = parseFloat(value);

    if (type === 'DRIVING' && !isNaN(numericValue) && numericValue > 0) {
        // Calculate driving impact
        carbonEmitted = CARBON_FACTORS.DRIVING * numericValue;
    } else if (type === 'MEAL' && CARBON_FACTORS[value]) {
        // Calculate meal impact
        carbonEmitted = CARBON_FACTORS[value];
    } else {
        console.error("Invalid input or activity type:", type, value);
        return; // Stop if input is invalid
    }

    // Update the global state
    totalCarbonFootprint += carbonEmitted;

    // Trigger UI update
    updateDisplay();
    
    // Optional: Log to console
    console.log(`Logged ${type}. Carbon added: ${carbonEmitted.toFixed(2)} kg CO2e.`);
}

// --- 3. DYNAMIC UI UPDATE FUNCTION ---

function updateDisplay() {
    const totalElement = document.getElementById('carbon-total');
    const impactFill = document.getElementById('impact-fill');
    
    // 1. Update Numerical Total
    totalElement.textContent = totalCarbonFootprint.toFixed(2);
    
    // 2. Update the Health Bar (Impact Fill)
    
    // Calculate percentage used against the daily budget
    let percentageUsed = (totalCarbonFootprint / DAILY_BUDGET_KG) * 100;

    // Cap the visual width at 100% for a clean bar, but allow colors to show 'over budget'
    const visualWidth = Math.min(percentageUsed, 100);
    impactFill.style.width = `${visualWidth}%`;

    // Determine color based on impact level (dynamic styling)
    let color = '';
    if (percentageUsed <= 50) {
        // Green: Low impact
        color = '#28a745';
    } else if (percentageUsed <= 100) {
        // Orange: Approaching budget
        color = '#ffc107'; 
    } else {
        // Red: Over budget
        color = '#dc3545';
    }
    
    // Apply the determined color
    impactFill.style.backgroundColor = color;
    
    // 3. Update Text Color if Over Budget
    if (percentageUsed > 100) {
        totalElement.style.color = color;
    } else {
        totalElement.style.color = '#333';
    }

    // 4. (Extension: Tree Animation Logic)
    // To implement the tree, you would swap a CSS class on a container element
    // based on the totalCarbonFootprint value, which would control background images
    // or CSS animations for the tree:
    
    /*
    const treeElement = document.getElementById('tree-animation');
    if (totalCarbonFootprint < 3) {
        treeElement.className = 'tree-healthy';
    } else if (totalCarbonFootprint < 7) {
        treeElement.className = 'tree-stressed';
    } else {
        treeElement.className = 'tree-sick';
    }
    */
}

// Initialize the display on load
document.addEventListener('DOMContentLoaded', updateDisplay);