# TrustWeave

**Explainable Trust & Risk Intelligence for Fintech and Account Aggregator Ecosystems**

TrustWeave is a production-quality, static website demonstrating a deterministic, explainable trust and risk assessment engine. Designed for fintech and Account Aggregator (AA) ecosystems where regulatory compliance and transparency are mandatory.

## Overview

TrustWeave provides transparent risk scoring that meets regulatory requirements for explainability. Every risk decision is backed by clear, auditable logic—no black boxes, no unexplained AI. The system analyzes activity signals including temporal patterns, IP consistency, device fingerprinting, and behavioral context to produce immediate, actionable risk assessments.

## Features

- **Deterministic Logic**: All risk calculations are transparent and reproducible
- **Explainable Results**: Every risk score includes detailed explanations and factor breakdowns
- **Real-Time Assessment**: Instant risk evaluation based on activity signals
- **Professional Design**: Modern, fintech-grade UI/UX that demonstrates credibility
- **Zero Dependencies**: Pure HTML, CSS, and JavaScript—works by opening `index.html`

## Architecture

The project follows a clean separation of concerns:

- **`index.html`** - Structure and content
- **`style.css`** - Modern, professional styling
- **`riskEngine.js`** - Core trust & risk logic (deterministic, explainable)
- **`app.js`** - UI interaction and result display

## Risk Assessment Factors

The engine evaluates five key factors:

1. **Temporal Pattern**: Analyzes time of day and day of week for unusual activity patterns
2. **IP Address Analysis**: Checks IP consistency with historical patterns and flags suspicious addresses
3. **Device Fingerprint**: Validates device fingerprint format and consistency
4. **User Agent**: Assesses browser/client legitimacy
5. **Activity Type**: Considers inherent risk levels of different activity types

Each factor contributes to a final risk score (0-100) and risk level (LOW/MEDIUM/HIGH), with clear explanations for each assessment.

## Usage

1. Open `index.html` in any modern web browser
2. Fill in the activity signals form:
   - Activity Timestamp
   - IP Address
   - Device Fingerprint
   - User Agent
   - Activity Type
   - Previous IP Addresses (optional)
3. Click "Assess Risk" to receive an explainable risk assessment

## Deployment

This site is designed to run on GitHub Pages. Simply:

1. Push all files to a GitHub repository
2. Enable GitHub Pages in repository settings
3. The site will be available at `https://[username].github.io/[repository-name]`

Alternatively, the site works by simply opening `index.html` locally in any browser.

## Technical Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools, frameworks, or external dependencies required
- No backend or external services needed

## Design Philosophy

TrustWeave prioritizes:
- **Clarity**: Every decision is explainable
- **Transparency**: No hidden logic or black boxes
- **Professionalism**: Design quality that demonstrates credibility
- **Simplicity**: Clean architecture without unnecessary complexity

---

Built for regulatory compliance and industry review. Every risk assessment is deterministic, auditable, and transparent.
