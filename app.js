/**
 * TrustWeave Application Logic
 * 
 * Handles scroll animations and UI interactions across all pages.
 */

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initEnginePage();
    initContactForm();
});

/**
 * Initialize scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length === 0) return;

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Show hero content immediately (no delay)
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.querySelectorAll('.reveal').forEach(el => {
                el.classList.add('visible');
            });
        }, 100);
    }
}

/**
 * Initialize Trust Engine page functionality
 */
function initEnginePage() {
    const riskForm = document.getElementById('riskForm');
    if (!riskForm) return;

    // Set default timestamp to current time
    const timestampInput = document.getElementById('timestamp');
    if (timestampInput) {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        timestampInput.value = now.toISOString().slice(0, 16);
    }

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

        // Check if risk engine is available
        if (typeof RiskEngine === 'undefined') {
            alert('Risk engine not loaded. Please refresh the page.');
            return;
        }

        // Assess risk
        const riskEngine = new RiskEngine();
        const result = riskEngine.assessRisk(formData);

        // Display results
        displayRiskResult(result);
    });
}

/**
 * Display risk assessment results
 */
function displayRiskResult(result) {
    const riskResult = document.getElementById('riskResult');
    if (!riskResult) return;

    // Show result section
    riskResult.classList.remove('hidden');

    // Trigger animation
    setTimeout(() => {
        riskResult.classList.add('visible');
    }, 10);

    // Update risk badge
    const riskBadge = document.getElementById('riskBadge');
    if (riskBadge) {
        riskBadge.textContent = result.level;
        riskBadge.className = `risk-badge ${result.level.toLowerCase()}`;
    }

    // Update score
    const riskScore = document.getElementById('riskScore');
    if (riskScore) {
        riskScore.textContent = result.score;
    }

    // Update score bar with animation
    const scoreBarFill = document.getElementById('scoreBarFill');
    if (scoreBarFill) {
        setTimeout(() => {
            scoreBarFill.style.width = `${result.score}%`;
            scoreBarFill.className = `score-bar-fill ${result.level.toLowerCase()}`;
        }, 100);
    }

    // Update explanation
    const explanation = document.getElementById('explanation');
    if (explanation) {
        explanation.textContent = result.explanation;
    }

    // Display risk factors
    const riskFactors = document.getElementById('riskFactors');
    if (riskFactors) {
        displayRiskFactors(result.factors);
    }

    // Scroll to results smoothly
    setTimeout(() => {
        riskResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);
}

/**
 * Display individual risk factors
 */
function displayRiskFactors(factors) {
    const riskFactors = document.getElementById('riskFactors');
    if (!riskFactors) return;

    riskFactors.innerHTML = '';

    factors.forEach((factor, index) => {
        const factorItem = document.createElement('div');
        factorItem.className = `factor-item ${factor.type}`;

        // Stagger animation
        factorItem.style.opacity = '0';
        factorItem.style.transform = 'translateY(10px)';
        factorItem.style.transition = `opacity 0.4s ease, transform 0.4s ease`;
        factorItem.style.transitionDelay = `${index * 0.1}s`;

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

        // Trigger animation
        setTimeout(() => {
            factorItem.style.opacity = '1';
            factorItem.style.transform = 'translateY(0)';
        }, 50);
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

/**
 * Initialize contact form
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // In a real implementation, this would send data to a server
        // For now, we'll just show a confirmation
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            message: document.getElementById('contactMessage').value
        };

        // Simple validation
        if (!formData.name || !formData.email || !formData.message) {
            alert('Please fill in all fields.');
            return;
        }

        // Animated Success Message
        const formContainer = contactForm.parentElement;
        const firstName = formData.name.split(' ')[0];

        // Fade out form
        contactForm.style.transition = 'opacity 0.3s ease';
        contactForm.style.opacity = '0';

        setTimeout(() => {
            formContainer.innerHTML = `
                <div class="success-message">
                    <div class="success-icon">✓</div>
                    <h3 class="success-title">Message Sent</h3>
                    <p class="success-text">Thanks for reaching out, ${firstName}.<br>We'll get back to you shortly.</p>
                </div>
            `;
        }, 300);
    });
}
