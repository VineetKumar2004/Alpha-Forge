import React from 'react';

const WorkflowStudio = () => {
  return (
    <div className="workflow-studio">
      <div className="panel-title">Active AI Workflows</div>
      
      <div className="workflow-grid">
        <WorkflowCard 
          title="Solana Sentiment Arbitrage" 
          desc="Buys SOL when X sentiment spike > 20% in 5 mins."
          stats="Profit: +12.4% (24h)"
          active
        />
        <WorkflowCard 
          title="Polymarket Hedger" 
          desc="Automatically hedges BTC positions using prediction markets."
          stats="Status: Monitoring"
        />
        <WorkflowCard 
          title="Yield Optimizer Bot" 
          desc="Auto-compound rewards across multiple DeFi protocols."
          stats="TVL: $1.2M"
          active
        />
        <WorkflowCard 
          title="News Alpha Ingester" 
          desc="Scans FED meetings and executes based on hawkish/dovish sentiment."
          stats="Accuracy: 91%"
        />
      </div>

      <button className="add-workflow-btn">
        + INITIALIZE NEW WORKFLOW
      </button>

      <style>{`
        .workflow-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .workflow-card-main { 
          background: var(--card); border: 1px solid var(--border); padding: 24px; border-radius: 12px;
          display: flex; flex-direction: column; gap: 12px; transition: 0.2s;
        }
        .workflow-card-main:hover { border-color: var(--accent); }
        .wf-title { font-family: var(--font-display); font-weight: 800; font-size: 16px; color: var(--text); }
        .wf-desc { font-size: 13px; color: var(--text-dim); line-height: 1.5; }
        .wf-stats { font-family: var(--font-mono); font-size: 11px; color: var(--accent); }
        
        .add-workflow-btn {
          margin-top: 32px; width: 100%; padding: 16px; background: transparent; 
          border: 1px dashed var(--accent); color: var(--accent); font-family: var(--font-mono);
          cursor: pointer; transition: 0.2s;
        }
        .add-workflow-btn:hover { background: var(--accent-dim); }
      `}</style>
    </div>
  );
};

const WorkflowCard = ({ title, desc, stats, active }) => (
  <div className="workflow-card-main">
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span className="wf-title">{title}</span>
      {active && <span style={{ fontSize: '10px', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>● ACTIVE</span>}
    </div>
    <p className="wf-desc">{desc}</p>
    <div className="wf-stats">{stats}</div>
  </div>
);

export default WorkflowStudio;
