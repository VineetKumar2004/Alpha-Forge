import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TerminalFeed from './components/TerminalFeed.jsx';
import WorkflowStudio from './components/WorkflowStudio.jsx';
import MarketIntel from './components/MarketIntel.jsx';
import StrategyMetrics from './components/StrategyMetrics.jsx';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [marketData, setMarketData] = useState({
    BTC: 64231.40,
    ETH: 3452.12,
    SOL: 145.67
  });

  // Simulate market fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prev => ({
        BTC: prev.BTC + (Math.random() * 20 - 10),
        ETH: prev.ETH + (Math.random() * 5 - 2.5),
        SOL: prev.SOL + (Math.random() * 0.5 - 0.25)
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-view">
        <header className="top-bar">
          <div className="status-indicator">
            <span className="pulse"></span>
            AI_CORE_ACTIVE // NODE_01_SOLANA
          </div>
          <div className="system-time mono">
            {new Date().toLocaleTimeString()}
          </div>
        </header>

        <div className="dashboard-grid">
          {/* Main Content Area */}
          <section className="panel center-panel">
            {activeTab === 'dashboard' && <MarketIntel data={marketData} />}
            {activeTab === 'workflows' && <WorkflowStudio />}
            {activeTab === 'analytics' && <StrategyMetrics />}
          </section>

          {/* Right Intel Pane */}
          <aside className="panel side-panel">
            <div className="panel-title">Active AI Agents</div>
            <AgentCard name="SentimentBot-X" status="Scanning" accuracy="94%" />
            <AgentCard name="ArbSentinel" status="Monitoring" accuracy="88%" />
            <AgentCard name="PolyOracle" status="Predicting" accuracy="91%" />
          </aside>

          {/* Bottom Execution Log */}
          <footer className="panel bottom-panel" style={{ gridColumn: 'span 2' }}>
            <TerminalFeed />
          </footer>
        </div>
      </main>
    </div>
  );
}

const AgentCard = ({ name, status, accuracy }) => (
  <div className="workflow-card">
    <div className="workflow-header">
      <div className="workflow-name">{name}</div>
      <div className="workflow-status">{status}</div>
    </div>
    <div style={{ fontSize: '10px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
      REASONING_ENGINE: Llama-3-70B<br />
      CONFIDENCE_SCORE: {accuracy}
    </div>
  </div>
);

export default App;
