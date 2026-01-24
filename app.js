/**
 * TrustWeave Application Logic
 * 
 * Connects the UI to the risk engine and handles user interactions.
 */

// Initialize risk engine
const riskEngine = new RiskEngine();

// DOM Elements
const riskForm = document.getElementById('riskForm');
const riskResult = document.getElementById('riskResult');
const riskBadge = document.getElementById('riskBadge');
const riskScore = document.getElementById('riskScore');
const scoreBarFill = document.getElementById('scoreBarFill');
const explanation = document.getElementById('explanation');
const riskFactors = document.getElementById('riskFactors');

// Set default timestamp to current time
const timestampInput = document.getElementById('timestamp');
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
timestampInput.value = now.toISOString().slice(0, 16);

// Form submission handler
riskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        timestamp: document.getElementById('timestamp').value,
        ipAddress: document.getElementById('ipAddress').value.trim(),
        deviceFingerprint: document.getElementById('deviceFingerprint').value.trim(),
        userAgent: document.getElementById('userAgent').value,
        activityType: document.getElementById('activityType').value,
        previousIPs: document.getElementById('previousIPs').value.trim()
    };

    // Validate required fields
    if (!formData.timestamp || !formData.ipAddress || !formData.deviceFingerprint || 
        !formData.userAgent || !formData.activityType) {
        alert('Please fill in all required fields.');
        return;
    }

    // Assess risk
    const result = riskEngine.assessRisk(formData);

    // Display results
    displayRiskResult(result);
});

/**
 * Display risk assessment results
 */
function displayRiskResult(result) {
    // Show result section
    riskResult.classList.remove('hidden');

    // Update risk badge
    riskBadge.textContent = result.level;
    riskBadge.className = `risk-badge ${result.level.toLowerCase()}`;

    // Update score
    riskScore.textContent = result.score;
    
    // Update score bar
    scoreBarFill.style.width = `${result.score}%`;
    scoreBarFill.className = `score-bar-fill ${result.level.toLowerCase()}`;

    // Update explanation
    explanation.textContent = result.explanation;

    // Display risk factors
    displayRiskFactors(result.factors);

    // Scroll to results
    riskResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Display individual risk factors
 */
function displayRiskFactors(factors) {
    riskFactors.innerHTML = '';

    factors.forEach(factor => {
        const factorItem = document.createElement('div');
        factorItem.className = `factor-item ${factor.type}`;

        const icon = getFactorIcon(factor.type);
        const impactLabel = getImpactLabel(factor.impact);

        factorItem.innerHTML = `
            <div class="factor-icon">${icon}</div>
            <div class="factor-content">
                <div class="factor-label">${factor.name}</div>
                <div class="factor-description">${factor.description}</div>
            </div>
            <div class="factor-impact ${getImpactType(factor.impact)}">${impactLabel}</div>
        `;

        riskFactors.appendChild(factorItem);
    });
}

/**
 * Get icon for factor type
 */
function getFactorIcon(type) {
    const icons = {
        'positive': '✓',
        'negative': '⚠',
        'neutral': '○'
    };
    return icons[type] || '○';
}

/**
 * Get impact label
 */
function getImpactLabel(impact) {
    if (impact > 0) {
        return `+${impact}`;
    } else if (impact < 0) {
        return impact.toString();
    } else {
        return '0';
    }
}

/**
 * Get impact type class
 */
function getImpactType(impact) {
    if (impact > 0) {
        return 'negative';
    } else if (impact < 0) {
        return 'positive';
    } else {
        return 'neutral';
    }
}
