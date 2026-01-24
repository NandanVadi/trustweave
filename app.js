/**
 * TrustWeave Application Interface
 * Handles scroll animations and risk engine interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    initObserver();
    initCalculator();
});

function initObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% is visible
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elements = document.querySelectorAll('.anim-reveal');
    elements.forEach(el => observer.observe(el));
}

function initCalculator() {
    const btn = document.getElementById('evaluateBtn');
    if (!btn) return;

    btn.addEventListener('click', () => {
        // 1. Gather Inputs
        const inputs = {
            ipType: document.getElementById('ipType').value,
            time: document.getElementById('time').value,
            context: document.getElementById('context').value
        };

        // 2. Execute Engine
        // Assumes window.TrustWeaveEngine is loaded via riskEngine.js
        const result = window.TrustWeaveEngine.evaluate(inputs);

        // 3. Render Results
        renderResult(result);
    });
}

function renderResult(result) {
    const box = document.getElementById('resultBox');
    const badge = document.getElementById('riskBadge');
    const scoreVal = document.getElementById('scoreVal');
    const list = document.getElementById('explanationList');

    // Update Text
    scoreVal.textContent = result.score;
    badge.textContent = result.level.label;

    // Update Badge Color Class
    badge.className = 'score-badge'; // Reset
    badge.classList.add(result.level.color);

    // Update Explanations
    list.innerHTML = '';
    result.explanation.forEach(text => {
        const li = document.createElement('li');
        li.textContent = `• ${text}`;
        li.style.marginBottom = '0.5rem';
        list.appendChild(li);
    });

    // Reveal Box
    box.classList.add('visible');
}
