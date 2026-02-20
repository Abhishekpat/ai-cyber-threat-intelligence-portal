# AI Cyber-Threat Intelligence Portal

A fully functional, client-side web application that simulates an AI-powered cyber-threat intelligence dashboard. This educational tool visualizes emerging security threats using structured threat data and provides real-time analytics.

## Live Demo

[View Live Site](https://PLACEHOLDER.netlify.app)

## Screenshots

![Dashboard](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white)

## Overview

The AI Cyber-Threat Intelligence Portal is designed as a hackathon-ready project that demonstrates threat intelligence visualization and analysis capabilities. It runs entirely in the browser without any backend infrastructure, making it instantly deployable and highly accessible.

## Features

### Threat Data Visualization
- **Real-time Dashboard** — Displays comprehensive threat statistics including total threats, critical threats, high severity threats, and medium severity threats
- **Dynamic Updates** — All visualizations update automatically when filters are applied
- **Threat Intelligence Feed** — Sortable and filterable table listing all detected threats

### Interactive Charts
- **Category Distribution** — Bar chart showing threat distribution across categories (Ransomware, Phishing, Malware, Data Breach, Exploit)
- **Severity Analysis** — Pie chart displaying the breakdown of threats by severity level
- **Timeline Visualization** — Line chart tracking threat detection over time

### Advanced Filtering & Search
- **Keyword Search** — Full-text search across threat titles and descriptions
- **Category Filter** — Filter threats by specific categories
- **Severity Filter** — Filter by severity levels (Critical, High, Medium, Low)
- **Region Filter** — Filter by geographic regions (North America, Europe, Asia, Global)
- **Reset Functionality** — One-click reset to clear all filters

### Threat Details Modal
- Click any threat to view comprehensive details including full description, category, severity, region, and detection date

### Simulated AI Insights
- **Most Active Threat Category** — Identifies which threat category has the highest occurrence
- **Most Affected Region** — Determines which geographic region is experiencing the most threats
- **Risk Level Assessment** — Calculates overall risk level based on critical threat percentage

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic markup and structure |
| CSS3 | Custom styling with CSS variables, flexbox, and grid |
| Vanilla JavaScript (ES6+) | Core application logic |
| Chart.js 4.4.0 | Data visualization (loaded via CDN) |
| Vite 5.4.2 | Development server |
| Netlify | Hosting and deployment |

## Project Structure

```
project/
├── index.html          # Main HTML structure
├── style.css           # Cybersecurity-themed dark UI styling
├── script.js           # Core application logic
├── data.json           # Simulated threat data (28 records)
├── netlify.toml        # Netlify deployment configuration
├── package.json        # NPM configuration
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites
- Any modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

### Run Locally

**Option 1: Direct File Open**
```bash
# Simply open index.html in your browser
```

**Option 2: Using Vite Dev Server**
```bash
npm install
npm run dev
```

**Option 3: Any Local Server**
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

Then open `http://localhost:8000` in your browser.

## How It Works

### Data Source
The application uses a local JSON file (`data.json`) containing 28 simulated threat records. Each threat record includes a unique identifier, threat title, category classification, severity level, geographic region, detection date, and detailed description.

### AI Analysis Simulation
The "AI-powered insights" are dynamically calculated from the dataset using JavaScript algorithms:
1. **Category Analysis** — Counts occurrences of each threat category and identifies the most frequent
2. **Regional Analysis** — Aggregates threats by region to determine the most affected area
3. **Risk Assessment** — Calculates the percentage of critical threats and assigns a risk level

These insights update in real-time as filters are applied.

## Deployment

This project is deployed on **Netlify** with continuous deployment from GitHub. Every push to the `main` branch triggers an automatic redeploy.

## License

This project is provided as-is for educational purposes.

## Author

Built as a hackathon-ready demonstration project.

---

> **Disclaimer**: This is a simulation tool. All threat data is fictional and created for educational purposes only. No actual threat intelligence or security scanning is performed.
