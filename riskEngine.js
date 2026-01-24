/**
 * TrustWeave Risk Engine
 * 
 * Deterministic, explainable risk assessment logic for fintech and AA ecosystems.
 * All calculations are transparent and auditable—no black boxes.
 */

class RiskEngine {
    constructor() {
        // Known risky IP ranges (simplified for demo)
        this.riskyIPRanges = [
            { start: '10.0.0.0', end: '10.0.0.10' }, // Example internal range
        ];
        
        // Known suspicious IPs (for demo purposes)
        this.suspiciousIPs = new Set([
            '192.168.100.1',
            '10.0.0.99'
        ]);
    }

    /**
     * Main risk assessment function
     * @param {Object} activity - Activity signals
     * @returns {Object} Risk assessment result with score, level, and explanation
     */
    assessRisk(activity) {
        const factors = [];
        let totalScore = 0;

        // Factor 1: Temporal Analysis
        const temporalFactor = this.analyzeTemporalPattern(activity.timestamp);
        factors.push(temporalFactor);
        totalScore += temporalFactor.impact;

        // Factor 2: IP Address Analysis
        const ipFactor = this.analyzeIPAddress(activity.ipAddress, activity.previousIPs);
        factors.push(ipFactor);
        totalScore += ipFactor.impact;

        // Factor 3: Device Fingerprint Consistency
        const deviceFactor = this.analyzeDeviceFingerprint(activity.deviceFingerprint);
        factors.push(deviceFactor);
        totalScore += deviceFactor.impact;

        // Factor 4: User Agent Analysis
        const userAgentFactor = this.analyzeUserAgent(activity.userAgent);
        factors.push(userAgentFactor);
        totalScore += userAgentFactor.impact;

        // Factor 5: Activity Type Risk
        const activityTypeFactor = this.analyzeActivityType(activity.activityType);
        factors.push(activityTypeFactor);
        totalScore += activityTypeFactor.impact;

        // Normalize score to 0-100 range
        const normalizedScore = Math.max(0, Math.min(100, Math.round(totalScore)));

        // Determine risk level
        const riskLevel = this.determineRiskLevel(normalizedScore);

        // Generate explanation
        const explanation = this.generateExplanation(normalizedScore, riskLevel, factors);

        return {
            score: normalizedScore,
            level: riskLevel,
            explanation: explanation,
            factors: factors
        };
    }

    /**
     * Analyze temporal patterns (time of day, day of week)
     */
    analyzeTemporalPattern(timestamp) {
        const date = new Date(timestamp);
        const hour = date.getHours();
        const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        
        let impact = 0;
        let description = '';
        let type = 'neutral';

        // Normal business hours: 9 AM - 6 PM, Monday-Friday
        const isBusinessHours = hour >= 9 && hour < 18 && !isWeekend;
        
        // Very late night / early morning: 2 AM - 5 AM
        const isVeryLateNight = hour >= 2 && hour < 5;
        
        // Late night: 11 PM - 2 AM or 5 AM - 7 AM
        const isLateNight = (hour >= 23 || hour < 7) && !isVeryLateNight;

        if (isBusinessHours) {
            impact = -5; // Reduces risk
            description = `Activity occurred during normal business hours (${this.formatTime(hour)} on ${this.getDayName(dayOfWeek)}). This is expected behavior.`;
            type = 'positive';
        } else if (isVeryLateNight) {
            impact = 15; // Increases risk
            description = `Activity occurred during very late night hours (${this.formatTime(hour)}). This is unusual and increases risk.`;
            type = 'negative';
        } else if (isLateNight) {
            impact = 8;
            description = `Activity occurred during late night hours (${this.formatTime(hour)}). This is somewhat unusual.`;
            type = 'negative';
        } else if (isWeekend) {
            impact = 5;
            description = `Activity occurred on a weekend (${this.getDayName(dayOfWeek)}). Weekend activity is less common.`;
            type = 'negative';
        } else {
            impact = 2;
            description = `Activity occurred during off-hours (${this.formatTime(hour)}).`;
            type = 'neutral';
        }

        return {
            name: 'Temporal Pattern',
            impact: impact,
            description: description,
            type: type
        };
    }

    /**
     * Analyze IP address for consistency and risk indicators
     */
    analyzeIPAddress(ipAddress, previousIPs) {
        let impact = 0;
        let description = '';
        let type = 'neutral';

        // Check if IP is in suspicious list
        if (this.suspiciousIPs.has(ipAddress)) {
            impact = 20;
            description = `IP address ${ipAddress} is flagged as suspicious based on historical patterns.`;
            type = 'negative';
        }
        // Check IP consistency with previous IPs
        else if (previousIPs && previousIPs.trim()) {
            const previousIPList = previousIPs.split(',').map(ip => ip.trim()).filter(ip => ip);
            const isConsistent = previousIPList.includes(ipAddress);
            
            if (isConsistent) {
                impact = -8;
                description = `IP address ${ipAddress} matches previous activity patterns. This indicates consistent device/location usage.`;
                type = 'positive';
            } else {
                // Check if IPs are from same subnet (first 3 octets)
                const currentSubnet = ipAddress.split('.').slice(0, 3).join('.');
                const sameSubnet = previousIPList.some(ip => {
                    const subnet = ip.split('.').slice(0, 3).join('.');
                    return subnet === currentSubnet;
                });

                if (sameSubnet) {
                    impact = 3;
                    description = `IP address ${ipAddress} differs from previous IPs but is from the same network subnet. Moderate risk.`;
                    type = 'neutral';
                } else {
                    impact = 12;
                    description = `IP address ${ipAddress} differs significantly from previous activity (${previousIPList.length} previous IPs). This may indicate location change or potential account compromise.`;
                    type = 'negative';
                }
            }
        } else {
            // No previous IPs to compare
            impact = 0;
            description = `IP address ${ipAddress} is being used for the first time. No historical comparison available.`;
            type = 'neutral';
        }

        return {
            name: 'IP Address Analysis',
            impact: impact,
            description: description,
            type: type
        };
    }

    /**
     * Analyze device fingerprint for consistency
     */
    analyzeDeviceFingerprint(fingerprint) {
        let impact = 0;
        let description = '';
        let type = 'neutral';

        // Check fingerprint format and characteristics
        const isValidFormat = /^[A-Z0-9]{8,}$/i.test(fingerprint);
        
        if (!isValidFormat) {
            impact = 10;
            description = `Device fingerprint "${fingerprint}" has an unusual format. This may indicate device spoofing or manipulation.`;
            type = 'negative';
        } else if (fingerprint.length < 8) {
            impact = 5;
            description = `Device fingerprint is shorter than expected. This may indicate incomplete device identification.`;
            type = 'negative';
        } else {
            impact = -3;
            description = `Device fingerprint "${fingerprint}" appears valid and properly formatted.`;
            type = 'positive';
        }

        return {
            name: 'Device Fingerprint',
            impact: impact,
            description: description,
            type: type
        };
    }

    /**
     * Analyze user agent for legitimacy
     */
    analyzeUserAgent(userAgent) {
        let impact = 0;
        let description = '';
        let type = 'neutral';

        const knownBrowsers = ['chrome', 'firefox', 'safari', 'edge'];
        
        if (knownBrowsers.includes(userAgent.toLowerCase())) {
            impact = -5;
            description = `User agent indicates a standard, modern browser (${userAgent}). This is expected behavior.`;
            type = 'positive';
        } else if (userAgent.toLowerCase() === 'unknown') {
            impact = 15;
            description = `User agent is unknown or unusual. This may indicate browser manipulation, automation tools, or suspicious client software.`;
            type = 'negative';
        } else {
            impact = 0;
            description = `User agent "${userAgent}" is acceptable.`;
            type = 'neutral';
        }

        return {
            name: 'User Agent',
            impact: impact,
            description: description,
            type: type
        };
    }

    /**
     * Analyze activity type for inherent risk
     */
    analyzeActivityType(activityType) {
        const riskMap = {
            'login': { impact: 5, description: 'Login activities carry moderate inherent risk as they represent authentication events.' },
            'transaction': { impact: 10, description: 'Transaction activities carry higher inherent risk due to financial implications.' },
            'data_access': { impact: 8, description: 'Data access activities carry elevated risk as they involve sensitive information retrieval.' },
            'account_modification': { impact: 12, description: 'Account modification activities carry the highest inherent risk as they can alter account settings or permissions.' }
        };

        const activityRisk = riskMap[activityType] || { impact: 0, description: 'Unknown activity type.' };

        return {
            name: 'Activity Type',
            impact: activityRisk.impact,
            description: activityRisk.description,
            type: activityRisk.impact > 8 ? 'negative' : activityRisk.impact < 5 ? 'positive' : 'neutral'
        };
    }

    /**
     * Determine risk level based on score
     */
    determineRiskLevel(score) {
        if (score < 30) {
            return 'LOW';
        } else if (score < 70) {
            return 'MEDIUM';
        } else {
            return 'HIGH';
        }
    }

    /**
     * Generate human-readable explanation
     */
    generateExplanation(score, level, factors) {
        const positiveFactors = factors.filter(f => f.type === 'positive').length;
        const negativeFactors = factors.filter(f => f.type === 'negative').length;
        const neutralFactors = factors.filter(f => f.type === 'neutral').length;

        let explanation = `Risk assessment completed with a score of ${score}/100, indicating ${level} risk. `;
        
        if (positiveFactors > negativeFactors) {
            explanation += `The assessment identified ${positiveFactors} positive indicators and ${negativeFactors} risk factors. `;
            explanation += `Overall, the activity shows patterns consistent with legitimate usage.`;
        } else if (negativeFactors > positiveFactors) {
            explanation += `The assessment identified ${negativeFactors} risk factors compared to ${positiveFactors} positive indicators. `;
            explanation += `Several aspects of this activity deviate from expected patterns and warrant additional scrutiny.`;
        } else {
            explanation += `The assessment shows a balanced mix of indicators (${positiveFactors} positive, ${negativeFactors} negative, ${neutralFactors} neutral). `;
            explanation += `The risk level reflects the cumulative assessment of all factors.`;
        }

        return explanation;
    }

    /**
     * Helper: Format hour for display
     */
    formatTime(hour) {
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
        return `${displayHour}:00 ${period}`;
    }

    /**
     * Helper: Get day name
     */
    getDayName(dayIndex) {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return days[dayIndex];
    }
}
