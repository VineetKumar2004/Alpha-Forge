import React from 'react';

const StrategyMetrics = () => {
  return (
    <div className="strategy-metrics animate-fade">
      <div className="panel-header">
        <div className="panel-title">Strategy Performance Analytics</div>
        <div className="time-selector">
          <button className="time-btn active">24H</button>
          <button className="time-btn">7D</button>
          <button className="time-btn">1M</button>
        </div>
      </div>
      
      <div className="metrics-summary">
        <MetricItem label="NET PROFIT" value="+$4,210.50" change="+12.4%" />
        <MetricItem label="WIN RATE" value="68.4%" change="+2.1%" />
        <MetricItem label="SHARPE" value="2.41" change="Optimal" />
        <MetricItem label="DRAWDOWN" value="-4.2%" change="Low Risk" isRed />
      </div>

      <div className="performance-chart-container">
        <div className="chart-bg-grid"></div>
        <svg viewBox="0 0 800 300" width="100%" height="300" className="pnl-chart">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Area under the curve */}
          <path
            d="M0,280 L50,240 L100,260 L150,180 L200,160 L250,190 L300,110 L350,130 L400,70 L450,90 L500,40 L550,60 L600,20 L650,40 L700,10 L750,30 L800,5 L800,300 L0,300 Z"
            fill="url(#chartGradient)"
          />
          
          {/* The line itself */}
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="0,280 50,240 100,260 150,180 200,160 250,190 300,110 350,130 400,70 450,90 500,40 550,60 600,20 650,40 700,10 750,30 800,5"
            className="chart-line-anim"
          />
        </svg>
      </div>

      <div className="recent-executions">
        <div className="panel-header" style={{ marginTop: '40px' }}>
          <div className="panel-title">Real-Time Execution Logs</div>
          <span className="live-tag">LIVE</span>
        </div>
        <div className="execution-table">
          <ExecutionRow asset="BTC/USDT" type="LONG" entry="64,120.00" pnl="+$142.50" time="2s ago" />
          <ExecutionRow asset="SOL/USDT" type="SHORT" entry="145.40" pnl="+$84.10" time="15s ago" />
          <ExecutionRow asset="ETH/USDT" type="LONG" entry="3,450.20" pnl="-$22.30" time="1m ago" isLoss />
          <ExecutionRow asset="JUP/USDC" type="LONG" entry="1.12" pnl="+$12.05" time="3m ago" />
        </div>
      </div>

      <style>{`
        .metrics-summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-bottom: 32px; }
        .metric-card { background: var(--card-bg); border: 1px solid var(--border); padding: 20px; border-radius: 12px; }
        .m-label { font-family: var(--font-mono); font-size: 10px; color: var(--text-secondary); letter-spacing: 1.5px; }
        .m-val { font-family: var(--font-display); font-size: 24px; font-weight: 800; color: var(--text-primary); margin: 8px 0; display: block; }
        .m-change { font-family: var(--font-mono); font-size: 11px; color: var(--accent); }
        .m-change.red { color: var(--accent-red); }

        .performance-chart-container { 
          position: relative; background: rgba(0,0,0,0.2); border-radius: 16px; border: 1px solid var(--border);
          overflow: hidden; padding: 20px;
        }
        .chart-bg-grid {
          position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 40px 40px; opacity: 0.5;
        }
        .pnl-chart { position: relative; z-index: 2; filter: drop-shadow(0 0 10px var(--accent-glow)); }
        
        .chart-line-anim {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: dash 3s ease-out forwards;
        }
        @keyframes dash { to { stroke-dashoffset: 0; } }

        .execution-table { background: var(--card-bg); border-radius: 12px; border: 1px solid var(--border); overflow: hidden; }
        .ex-row { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr; padding: 16px 24px; border-bottom: 1px solid var(--border); font-family: var(--font-mono); font-size: 12px; }
        .ex-row:last-child { border-bottom: none; }
        .side-tag { padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 600; }
        .side-long { background: rgba(0, 255, 136, 0.1); color: var(--accent); }
        .side-short { background: rgba(255, 62, 96, 0.1); color: var(--accent-red); }

        .time-selector { display: flex; gap: 8px; }
        .time-btn { background: none; border: 1px solid var(--border); color: var(--text-secondary); padding: 4px 12px; border-radius: 6px; font-family: var(--font-mono); font-size: 10px; cursor: pointer; transition: 0.2s; }
        .time-btn.active { border-color: var(--accent); color: var(--accent); background: var(--accent-dim); }

        .live-tag { font-family: var(--font-mono); font-size: 10px; color: var(--accent); display: flex; align-items: center; gap: 6px; }
        .live-tag::before { content: ''; width: 6px; height: 6px; background: var(--accent); border-radius: 50%; animation: pulse 1s infinite; }
      `}</style>
    </div>
  );
};

const MetricItem = ({ label, value, change, isRed }) => (
  <div className="metric-card">
    <span className="m-label">{label}</span>
    <span className="m-val">{value}</span>
    <span className={`m-change ${isRed ? 'red' : ''}`}>{change}</span>
  </div>
);

const ExecutionRow = ({ asset, type, entry, pnl, time, isLoss }) => (
  <div className="ex-row">
    <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{asset}</span>
    <span><span className={`side-tag ${type === 'LONG' ? 'side-long' : 'side-short'}`}>{type}</span></span>
    <span style={{ color: 'var(--text-secondary)' }}>${entry}</span>
    <span style={{ color: isLoss ? 'var(--accent-red)' : 'var(--accent)' }}>{pnl}</span>
    <span style={{ color: 'var(--text-dim)', textAlign: 'right' }}>{time}</span>
  </div>
);

export default StrategyMetrics;
