/**
 * TrustWeave Risk Engine
 * Client-side explainable trust logic.
 */

class RiskEngine {
    constructor() {
        this.baseScore = 50;
    }

    /**
     * Evaluate trust based on simple signals.
     * @param {Object} signals - Inputs from the UI.
     * @returns {Object} Result containing score, risk level, and explanation.
     */
    evaluate(signals) {
        let score = this.baseScore;
        const reasons = [];

        // 1. IP Context Analysis
        if (signals.ipType === 'residential') {
            score += 20;
            reasons.push("Traffic originates from a known residential ISP (+20).");
        } else if (signals.ipType === 'vpn') {
            score -= 15;
            reasons.push("Anonymizing VPN detected (-15).");
        } else {
            reasons.push("IP reputation is neutral (0).");
        }

        // 2. Temporal Analysis
        if (signals.time === 'business_hours') {
            score += 10;
            reasons.push("Activity aligns with user's historical active hours (+10).");
        } else if (signals.time === 'late_night') {
            score -= 10;
            reasons.push("Unusual late-night activity detected (-10).");
        }

        // 3. Behavioral/Context Analysis
        if (signals.context === 'login') {
            // Logins are standard
            score += 5;
            reasons.push("Standard authentication request (+5).");
        } else if (signals.context === 'high_value_transfer') {
            score -= 20;
            reasons.push("High-value asset movement requires elevated scrutiny (-20).");
        } else if (signals.context === 'device_change') {
            score -= 25;
            reasons.push("New device fingerprint recognized (-25).");
        }

        // Clamp Score
        score = Math.max(0, Math.min(100, score));

        return {
            score: score,
            level: this.getRiskLevel(score),
            explanation: reasons
        };
    }

    getRiskLevel(score) {
        if (score >= 80) return { label: 'TRUSTED', color: 'green' };
        if (score >= 50) return { label: 'VERIFY', color: 'yellow' };
        return { label: 'RISK', color: 'red' };
    }
}

// Global Export
window.TrustWeaveEngine = new RiskEngine();
