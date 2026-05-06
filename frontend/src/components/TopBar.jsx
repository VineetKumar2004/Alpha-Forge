import React, { useState, useEffect } from 'react';

const TopBar = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <span className="breadcrumb">ALPHAFORGE / NODE_01 / <span className="active">DASHBOARD</span></span>
      </div>

      <div className="top-bar-center">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="CMD_SEARCH: TICKERS, BOTS, REASONING..." readOnly />
        </div>
      </div>

      <div className="top-bar-right">
        <div className="system-metrics">
          <div className="metric">
            <span className="m-label">LATENCY</span>
            <span className="m-val">42ms</span>
          </div>
          <div className="metric">
            <span className="m-label">TPS</span>
            <span className="m-val">1.2k</span>
          </div>
        </div>
        <div className="clock-box">{time}</div>
      </div>

      <style>{`
        .top-bar {
          height: 48px;
          background: var(--bg-panel);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          z-index: 100;
        }
        .top-bar-left .breadcrumb { font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); letter-spacing: 1px; }
        .top-bar-left .active { color: var(--accent-green); }

        .top-bar-center { flex: 0.5; }
        .search-bar { 
          background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 4px; padding: 6px 12px;
          display: flex; align-items: center; gap: 10px;
        }
        .search-icon { font-size: 12px; opacity: 0.5; }
        .search-bar input { background: none; border: none; color: var(--text-primary); font-family: var(--font-mono); font-size: 10px; width: 100%; outline: none; }

        .top-bar-right { display: flex; align-items: center; gap: 32px; }
        .system-metrics { display: flex; gap: 24px; }
        .metric { display: flex; flex-direction: column; align-items: flex-end; }
        .m-label { font-family: var(--font-mono); font-size: 8px; color: var(--text-dim); }
        .m-val { font-family: var(--font-mono); font-size: 11px; color: var(--accent-amber); }
        .clock-box { font-family: var(--font-mono); font-size: 13px; color: var(--accent-green); min-width: 100px; text-align: right; }
      `}</style>
    </header>
  );
};

export default TopBar;
