<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/nh-logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/nh-logo-light.svg">
    <img alt="NH" src="assets/nh-logo-dark.svg" width="80">
  </picture>
</p>

<h1 align="center">web-behavior-insights</h1>
<p align="center"><strong>Cart abandonment prediction, CLV estimation, and behavioral archetypes from e-commerce clickstream data</strong></p>

<p align="center">
  <a href="https://behaviorinsights.nicholashidalgo.com"><img src="https://img.shields.io/badge/Live_Demo-blue?style=for-the-badge" alt="Demo"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11-3776AB?style=flat&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/pandas-150458?style=flat&logo=pandas&logoColor=white" alt="pandas">
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=flat&logo=scikit-learn&logoColor=white" alt="scikit-learn">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Recharts-22b5bf?style=flat" alt="Recharts">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white" alt="PostgreSQL">
</p>

---

### What This Is

ML-adjacent behavioral analytics pipeline: clickstream data generation, cart abandonment analysis, customer lifetime value estimation, behavioral archetype segmentation, and composite engagement scoring. Demonstrates the analytical techniques used for digital personalization and optimization.

### What It Demonstrates

- **Cart abandonment analysis** segmented by user type, device, referrer, and cart value
- **Customer lifetime value (CLV) estimation** using weighted behavioral signals (sessions, engagement, order history)
- **Behavioral archetype identification** (Browser, Researcher, Deal Hunter, Loyal Buyer, Impulse Buyer)
- **Composite engagement scoring** model with validated predictive power (0.9+ engagement = 80% CVR)
- **Personalization opportunity identification** from engagement/purchase correlation patterns
- **Monthly trend monitoring** for conversion, cart rates, and revenue

### Key Findings

| Metric | Value | Insight |
|---|---|---|
| Cart abandonment rate | 94.6% | Industry typical for e-commerce |
| Loyal buyer abandon rate | 89.4% | 5pp better than average; lowest among types |
| Browser abandon rate | 99.6% | Confirms lack of purchase intent |
| VIP tier (2% of users) avg revenue | $1,160 | Disproportionate value concentration |
| Engagement 0.9+ CVR | 80.4% | Engagement score strongly predicts purchase |
| Engagement inflection point | 0.5-0.6 | Where CVR jumps from ~0% to 1.24% |

### Quickstart

```bash
git clone https://github.com/nicholashidalgo/web-behavior-insights.git
cd web-behavior-insights
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python src/generate_data.py
python src/analytics.py
```

---

<p align="center">
  <a href="https://www.linkedin.com/in/nicholashidalgo"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>&nbsp;&nbsp;
  <a href="https://nicholashidalgo.com"><img src="https://img.shields.io/badge/Website-000000?style=for-the-badge&logo=About.me&logoColor=white" alt="Website"></a>&nbsp;&nbsp;
  <a href="mailto:analytics@nicholashidalgo.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
</p>
