import React, { useState, useEffect, useRef } from 'react';

const TerminalPane = () => {
  const [lines, setLines] = useState([
    { text: '[SYSTEM] Initializing AlphaForge Core v1.2.4...', type: 'sys' },
    { text: '[NETWORK] Connected to Binance, Coinbase, Polymarket Gateways.', type: 'sys' },
    { text: '[AI] Starting Sentinel_Bot sentiment scan...', type: 'ai' },
  ]);

  const terminalEndRef = useRef(null);

  const logs = [
    { text: 'Scanning BTC-USDT liquidity depths...', type: 'ai' },
    { text: 'Sentiment analysis on Twitter: BULLISH (89/100)', type: 'ai' },
    { text: 'Alert: Discrepancy found on Polymarket "BTC > 70k"', type: 'alert' },
    { text: 'Executing reasoning engine step 4...', type: 'ai' },
    { text: 'Signal generated: BUY 0.25 BTC', type: 'success' },
    { text: 'Ingesting NewsAlpha feed: FED interest rate comments...', type: 'sys' },
    { text: 'Agent Alpha_1: Monitoring MEV opportunities...', type: 'ai' },
    { text: 'System load: 14.2% | Latency: 42ms', type: 'sys' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomLog = logs[Math.floor(Math.random() * logs.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLines(prev => [...prev.slice(-40), { ...randomLog, text: `[${timestamp}] ${randomLog.text}` }]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const getLineColor = (type) => {
    switch (type) {
      case 'sys': return 'var(--text-muted)';
      case 'ai': return 'var(--accent-green)';
      case 'alert': return 'var(--accent-amber)';
      case 'success': return 'var(--accent-blue)';
      default: return 'var(--text-primary)';
    }
  };

  return (
    <div className="terminal-pane">
      <div className="panel-header">Live Reasoning Engine logs</div>
      <div className="terminal-body">
        {lines.map((line, idx) => (
          <div key={idx} className="terminal-line" style={{ color: getLineColor(line.type) }}>
            <span className="terminal-prompt">{'>'}</span> {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      <style>{`
        .terminal-pane { height: 100%; display: flex; flex-direction: column; }
        .terminal-body { 
          flex: 1; padding: 16px 0; overflow-y: auto; 
          background: rgba(0,0,0,0.4);
          font-family: var(--font-mono);
          font-size: 11px;
        }
        .terminal-prompt { color: var(--accent-green); margin-right: 8px; opacity: 0.5; }
        .terminal-line { margin-bottom: 2px; }
      `}</style>
    </div>
  );
};

export default TerminalPane;
