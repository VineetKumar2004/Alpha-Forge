# AlphaForge | AI-Driven Financial Workflow Platform

![Platform Preview](https://img.shields.io/badge/AlphaForge-v1.0.0--beta-00ff88?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/React_18-Vite-blue?style=for-the-badge&logo=react)
![Backend](https://img.shields.io/badge/Node.js-Express-lightgrey?style=for-the-badge&logo=node.js)
![Database](https://img.shields.io/badge/MySQL-8.0-orange?style=for-the-badge&logo=mysql)

**AlphaForge** is a high-performance, real-time financial intelligence platform designed to build, manage, and monitor AI-driven trading workflows. It combines advanced machine learning sentiment analysis with automated execution engines to identify and capitalize on market alpha across crypto and traditional markets.

## 🚀 Key Features

### 1. Market Intelligence Terminal
- **Real-Time Data**: Live-updating price tickers for BTC, ETH, and SOL.
- **Order Book Simulation**: High-fidelity depth-of-market visualization.
- **AI Sentiment Engine**: Natural language processing (Llama-3) of social feeds to determine market bias.

### 2. AI Workflow Studio
- **Agent Management**: Monitor autonomous agents like *SentimentBot-X* and *ArbSentinel*.
- **Workflow Orchestration**: Configure complex triggers (e.g., "Buy SOL when X sentiment spike > 20%").
- **Live Sync**: Real-time status updates from neural engine nodes.

### 3. Strategy Analytics
- **Performance Charting**: Professional Area Charts with gradient fills and glow effects.
- **Quantitative Metrics**: Real-time calculation of Win Rate, Sharpe Ratio, and Maximum Drawdown.
- **Execution Logs**: Detailed audit trail of every AI-initiated trade and its PnL.

---

## 🛠️ Technical Stack

- **Frontend**: React 18, Vite, Custom CSS3 (Glassmorphism & SVG).
- **Backend**: Node.js, Express.
- **Database**: MySQL 8.
- **Aesthetics**: Premium dark-mode UI with Syne & JetBrains Mono typography.

---

## 📦 Installation & Setup

### 1. Database Configuration
Import the provided schema into your MySQL instance:
```bash
mysql -u your_user -p < backend/db/schema.sql
```

### 2. Backend Setup
```bash
cd backend
npm install
# Configure your .env file with DB credentials
npm start
```
*Server runs on `http://localhost:5000`*

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Client runs on `http://localhost:5173`*

---

## 📈 Platform Aesthetics
AlphaForge follows a **Minimalist Terminal Design System**:
- **Glassmorphism**: Backdrop-blur effects for premium transparency.
- **Grid Systems**: High-density data layouts for professional quant usage.
- **Animations**: Smooth `fadeInUp` and `svg-dash` animations for a polished experience.

---
Built with ⚡ by AlphaForge Engineering.
