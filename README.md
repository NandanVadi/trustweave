# TrustWeave

**Explainable Trust & Risk Intelligence for Fintech Ecosystems**

TrustWeave is a premium, production-grade static website that demonstrates a deterministic, explainable trust and risk assessment engine. It is designed for Account Aggregator (AA) ecosystems and high-compliance fintech environments where transparency is non-negotiable.

## 🚀 Overview

TrustWeave replaces the "black box" of traditional AI risk scoring with **transparent, auditable logic**. The system intake activity signals—temporal patterns, IP consistency, device fingerprints, and behavioral context—and provides an immediate risk score with a human-readable explanation.

This project showcases a **"Deep Space" aesthetic**, combining professional credibility with a modern, immersive user experience featuring glassmorphism, neon accents, and smooth scroll animations.

---

## ✨ Key Features

### 🧠 The Trust Engine
At the core is `riskEngine.js`, a deterministic logic system that evaluates risk without opacity.
-   **Explainable Scoring**: Every score (0-100) comes with a generated narrative explaining *why*.
-   **Five-Factor Analysis**:
    1.  **Temporal Patterns**: Flags unusual activity times (e.g., 3 AM transactions).
    2.  **IP Consistency**: Checks for subnet matches and historical anomalies.
    3.  **Device Fingerprinting**: Validates device integrity and formatting.
    4.  **User Agent Verification**: Detects bot-like or unusual browser signatures.
    5.  **Activity Sensitivity**: weights risk based on action type (e.g., Login vs. Funds Transfer).

### 🎨 "Deep Space" Design System
A custom-built, premium aesthetic designed to build user trust through visual excellence.
-   **Dark Mode**: Deep navy/black backgrounds with subtle radial gradients (Cyber Cyan & Electric Purple).
-   **Glassmorphism**: Translucent, frosted-glass UI elements for navigation and cards.
-   **Micro-Interactions**: Smooth hover lifts, glowing borders, and scroll-triggered reveals.
-   **Responsive Grid**: A strict, professional grid layout for complex forms and data displays.

### ⚡ Interactive Experience
-   **Live Evaluation**: The [Engine Page](engine.html) lets users input dummy data to see the risk logic in real-time.
-   **Dynamic Feedback**: Forms feature custom, animated success states (no browser alerts).
-   **Performance**: Zero inputs latency, pure vanilla JavaScript execution.

---

## 🛠 Project Structure

The project is built with **zero external dependencies**—just pure, standards-compliant web technologies.

```
/
├── index.html        # Landing page with value proposition and features
├── engine.html       # The interactive Risk Engine interface
├── contact.html      # Contact form with custom animations
├── about.html        # Project philosophy and principles
├── style.css         # "Deep Space" design system and animations
├── app.js            # UI interaction logic (scroll reveals, forms)
└── riskEngine.js     # Core deterministic risk logic
```

## 🚦 Usage

1.  **Clone or Download**: Get the repository files.
2.  **Run**: Simply open `index.html` in any modern web browser.
    -   *No `npm install`.*
    -   *No build server.*
    -   *No backend.*
3.  **Explore**:
    -   Navigate to the **Engine** page.
    -   Enter sample data (e.g., a "3 AM" timestamp or "Unknown" browser).
    -   Click "Assess Risk" to see the transparent scoring in action.

## 🔮 Future Roadmap

-   **Dashboard Visualization**: Charting historical risk trends.
-   **API Integration**: Hooking `riskEngine.js` into a real backend endpoint.
-   **Profile Management**: Storing user "trust profiles" in local storage.

---

&copy; 2026 TrustWeave. Built for transparency.
