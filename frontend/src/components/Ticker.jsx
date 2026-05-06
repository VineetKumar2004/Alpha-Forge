import React, { useState } from 'react';

const Ticker = () => {
  const [isPaused, setIsPaused] = useState(false);

  const tickerItems = [
    { text: 'BTC/USD', type: 'label' },
    { text: '▲ +2.4%', type: 'pos' },
    { text: '|', type: 'sep' },
    { text: 'ETH/USD', type: 'label' },
    { text: '▼ -1.2%', type: 'neg' },
    { text: '|', type: 'sep' },
    { text: 'AI WORKFLOWS:', type: 'label' },
    { text: 'HIRING NOW', type: 'highlight' },
    { text: '|', type: 'sep' },
    { text: 'SOL/USD', type: 'label' },
    { text: '▲ +5.8%', type: 'pos' },
    { text: '|', type: 'sep' },
    { text: 'TRADING BOTS', type: 'label' },
    { text: '|', type: 'sep' },
    { text: 'PREDICTION MARKETS', type: 'label' },
    { text: '|', type: 'sep' },
    { text: 'FULL-TIME REMOTE', type: 'label' },
    { text: '|', type: 'sep' },
    { text: 'S&P500', type: 'label' },
    { text: '▲ +0.3%', type: 'pos' },
    { text: '|', type: 'sep' },
    { text: 'AI-NATIVE PREFERRED', type: 'label' },
    { text: '|', type: 'sep' },
    { text: 'APPLY NOW ↓', type: 'highlight' },
    { text: '|', type: 'sep' },
  ];

  const fullList = [...tickerItems, ...tickerItems];

  const getItemClass = (type) => {
    switch (type) {
      case 'pos': return 'ticker-pos';
      case 'neg': return 'ticker-neg';
      case 'highlight': return 'ticker-highlight';
      case 'sep': return 'ticker-sep';
      default: return '';
    }
  };

  return (
    <div 
      className="ticker-wrapper"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div 
        className="ticker-content"
        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
      >
        {fullList.map((item, idx) => (
          <span key={idx} className={`ticker-item ${getItemClass(item.type)}`}>
            {item.text}
          </span>
        ))}
      </div>

      <style>{`
        .ticker-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 32px;
          background: #050508;
          border-bottom: 1px solid var(--border);
          overflow: hidden;
          z-index: 1000;
          display: flex;
          align-items: center;
        }
        .ticker-content {
          display: flex;
          white-space: nowrap;
          animation: ticker-scroll 40s linear infinite;
        }
        .ticker-item {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-primary);
          margin-right: 12px;
          display: inline-block;
        }
        .ticker-pos { color: var(--accent-green); }
        .ticker-neg { color: var(--accent-red); }
        .ticker-highlight { color: var(--accent-amber); font-weight: 700; }
        .ticker-sep { color: var(--text-dim); margin: 0 4px; }
      `}</style>
    </div>
  );
};

export default Ticker;
