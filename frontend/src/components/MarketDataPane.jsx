import React, { useState, useEffect } from 'react';

const MarketDataPane = () => {
  const [prices, setPrices] = useState({
    BTC: 64231.40,
    ETH: 3452.12,
    SOL: 145.67
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => ({
        BTC: prev.BTC + (Math.random() * 20 - 10),
        ETH: prev.ETH + (Math.random() * 5 - 2.5),
        SOL: prev.SOL + (Math.random() * 0.5 - 0.25)
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="market-data-pane">
      <div className="panel-header">Real-Time Market Data</div>
      
      <div className="price-cards">
        {Object.entries(prices).map(([ticker, val]) => (
          <div key={ticker} className="price-card">
            <span className="ticker-sym">{ticker}/USDT</span>
            <span className="ticker-val">${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        ))}
      </div>

      <div className="order-book-container">
        <div className="order-book-side bids">
          <div className="ob-header">BIDS (BUY)</div>
          <OrderRow price={prices.BTC - 1} size="0.45" />
          <OrderRow price={prices.BTC - 4} size="1.20" />
          <OrderRow price={prices.BTC - 8} size="0.15" />
          <OrderRow price={prices.BTC - 12} size="3.40" />
        </div>
        <div className="order-book-side asks">
          <div className="ob-header red">ASKS (SELL)</div>
          <OrderRow price={prices.BTC + 1} size="0.22" isAsk />
          <OrderRow price={prices.BTC + 5} size="0.88" isAsk />
          <OrderRow price={prices.BTC + 9} size="1.45" isAsk />
          <OrderRow price={prices.BTC + 15} size="0.10" isAsk />
        </div>
      </div>

      <div className="chart-placeholder">
        <div className="chart-line-y"></div>
        <div className="chart-line-x"></div>
        <div className="chart-bars">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="chart-bar" 
              style={{ height: `${Math.random() * 100 + 40}px`, background: Math.random() > 0.5 ? 'var(--accent-green)' : 'var(--accent-red)' }}
            ></div>
          ))}
        </div>
      </div>

      <style>{`
        .market-data-pane { padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 24px; }
        .price-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        .price-card { 
          background: var(--bg-card); border: 1px solid var(--border); padding: 12px; border-radius: 4px;
          display: flex; flex-direction: column; gap: 4px;
        }
        .ticker-sym { font-family: var(--font-mono); font-size: 10px; color: var(--text-muted); }
        .ticker-val { font-family: var(--font-display); font-size: 18px; color: var(--accent-green); }
        
        .order-book-container { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; font-family: var(--font-mono); font-size: 11px; }
        .ob-header { color: var(--accent-green); margin-bottom: 8px; opacity: 0.8; letter-spacing: 1px; }
        .ob-header.red { color: var(--accent-red); }
        
        .order-row { display: flex; justify-content: space-between; margin-bottom: 2px; }
        .or-price { color: var(--accent-green); }
        .or-price.red { color: var(--accent-red); }
        .or-size { color: var(--text-muted); }

        .chart-placeholder { 
          flex: 1; border: 1px solid var(--border); background: rgba(0,0,0,0.2); border-radius: 4px; 
          position: relative; overflow: hidden; display: flex; align-items: flex-end; padding: 0 10px;
        }
        .chart-bars { display: flex; align-items: flex-end; gap: 6px; width: 100%; justify-content: space-between; }
        .chart-bar { width: 12px; border-radius: 2px 2px 0 0; opacity: 0.6; transition: height 0.5s ease; }
      `}</style>
    </div>
  );
};

const OrderRow = ({ price, size, isAsk }) => (
  <div className="order-row">
    <span className={`or-price ${isAsk ? 'red' : ''}`}>{price.toFixed(2)}</span>
    <span className="or-size">{size}</span>
  </div>
);

export default MarketDataPane;
