import React, { useState, useEffect } from 'react';

const MarketIntel = ({ data }) => {
  const [orderBook, setOrderBook] = useState([]);

  useEffect(() => {
    // Simulate live order book
    const generateOrders = () => {
      return [...Array(10)].map((_, i) => ({
        price: (data.BTC + (Math.random() * 10 - 5)).toFixed(2),
        size: (Math.random() * 2).toFixed(4),
        total: (Math.random() * 10).toFixed(2),
        side: Math.random() > 0.5 ? 'buy' : 'sell'
      })).sort((a, b) => b.price - a.price);
    };
    
    setOrderBook(generateOrders());
    const interval = setInterval(() => setOrderBook(generateOrders()), 2000);
    return () => clearInterval(interval);
  }, [data.BTC]);

  return (
    <div className="market-intel animate-fade">
      <div className="panel-header">
        <div className="panel-title">Real-Time Market Intelligence</div>
        <div className="status-pill">NODE_SYNCED</div>
      </div>

      <div className="tickers-container">
        <TickerItem name="Bitcoin" sym="BTC" price={data.BTC} change="+2.41%" vol="24.1B" />
        <TickerItem name="Ethereum" sym="ETH" price={data.ETH} change="-0.82%" vol="12.4B" />
        <TickerItem name="Solana" sym="SOL" price={data.SOL} change="+5.12%" vol="4.2B" />
      </div>

      <div className="intel-grid">
        <div className="order-book-panel">
          <div className="panel-title-sm">LIVE ORDER BOOK (BTC/USDT)</div>
          <div className="ob-header">
            <span>PRICE</span>
            <span>SIZE</span>
            <span style={{ textAlign: 'right' }}>TOTAL</span>
          </div>
          <div className="ob-list">
            {orderBook.map((order, i) => (
              <div key={i} className={`ob-row ${order.side}`}>
                <div className="ob-fill" style={{ width: `${order.total * 10}%` }}></div>
                <span className="ob-price">{order.price}</span>
                <span>{order.size}</span>
                <span style={{ textAlign: 'right' }}>{order.total}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ai-insight-panel">
          <div className="panel-title-sm">AI SENTIMENT ANALYSIS</div>
          <div className="sentiment-card">
            <div className="sentiment-meter">
              <div className="meter-fill" style={{ width: '78%' }}></div>
              <span className="meter-label">BULLISH (78%)</span>
            </div>
            <p className="insight-text">
              <span className="ai-tag">LLAMA-3-RESEARCH</span>: Solana ecosystem shows strong accumulation patterns in the 140-145 range. 
              X Sentiment is trending high (92/100). Neural engine predicts a 5.2% upside in the next 4H window.
            </p>
            <div className="tags-row">
              <span className="i-tag">#SOL_BULLISH</span>
              <span className="i-tag">#MARKET_LONG</span>
              <span className="i-tag">#ALPHA_DETECTED</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .tickers-container { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 32px; }
        .ticker-card-v2 { 
          background: var(--card-bg); border: 1px solid var(--border); padding: 24px; border-radius: 16px; 
          position: relative; overflow: hidden;
        }
        .ticker-card-v2::before {
          content: ''; position: absolute; top: 0; left: 0; width: 4px; height: 100%; background: var(--accent); opacity: 0.5;
        }
        .ticker-name-v2 { font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary); }
        .ticker-price-v2 { font-family: var(--font-display); font-size: 28px; font-weight: 800; margin: 8px 0; }
        .ticker-meta { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10px; }

        .intel-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .order-book-panel { background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
        .panel-title-sm { font-family: var(--font-mono); font-size: 10px; color: var(--text-dim); margin-bottom: 16px; letter-spacing: 1px; }
        
        .ob-header { display: grid; grid-template-columns: 1fr 1fr 1fr; font-family: var(--font-mono); font-size: 9px; color: var(--text-dim); padding: 0 8px 8px; border-bottom: 1px solid var(--border); }
        .ob-list { margin-top: 8px; }
        .ob-row { 
          display: grid; grid-template-columns: 1fr 1fr 1fr; padding: 6px 8px; font-family: var(--font-mono); font-size: 11px; 
          position: relative; transition: 0.1s;
        }
        .ob-fill { position: absolute; top: 0; right: 0; bottom: 0; background: rgba(0,255,136,0.05); z-index: 1; transition: 0.3s; }
        .ob-row.sell .ob-fill { background: rgba(255,62,96,0.05); }
        .ob-row.buy .ob-price { color: var(--accent); }
        .ob-row.sell .ob-price { color: var(--accent-red); }
        .ob-row span { position: relative; z-index: 2; }

        .ai-insight-panel { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 24px; }
        .sentiment-meter { height: 32px; background: rgba(255,255,255,0.05); border-radius: 6px; position: relative; overflow: hidden; margin-bottom: 20px; }
        .meter-fill { height: 100%; background: linear-gradient(90deg, var(--accent-red), var(--accent)); transition: width 1s ease-in-out; }
        .meter-label { position: absolute; top: 50%; left: 12px; transform: translateY(-50%); font-family: var(--font-mono); font-size: 10px; font-weight: 700; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.5); }
        
        .insight-text { font-size: 14px; line-height: 1.6; color: var(--text-secondary); margin-bottom: 20px; }
        .ai-tag { color: var(--accent); font-family: var(--font-mono); font-weight: 700; font-size: 11px; margin-right: 8px; }
        
        .tags-row { display: flex; gap: 8px; flex-wrap: wrap; }
        .i-tag { font-family: var(--font-mono); font-size: 9px; padding: 4px 10px; background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 4px; color: var(--text-dim); }
        
        .status-pill { font-family: var(--font-mono); font-size: 9px; color: var(--accent); background: var(--accent-dim); padding: 4px 12px; border-radius: 20px; border: 1px solid var(--accent); }
      `}</style>
    </div>
  );
};

const TickerItem = ({ name, sym, price, change, vol }) => (
  <div className="ticker-card-v2">
    <div className="ticker-name-v2">{name} ({sym})</div>
    <div className="ticker-price-v2">${price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
    <div className="ticker-meta">
      <span style={{ color: change.startsWith('+') ? 'var(--accent)' : 'var(--accent-red)' }}>{change}</span>
      <span style={{ color: 'var(--text-dim)' }}>VOL: {vol}</span>
    </div>
  </div>
);

export default MarketIntel;
