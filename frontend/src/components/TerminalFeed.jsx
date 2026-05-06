import React, { useState, useEffect, useRef } from 'react';

const TerminalFeed = () => {
  const [logs, setLogs] = useState([
    { ts: '14:20:01', cmd: 'INIT', val: 'Neural_Engine_V4_Ready' },
    { ts: '14:20:05', cmd: 'SCAN', val: 'Fetching_Binance_Solana_Orderbook' },
    { ts: '14:20:08', cmd: 'AI', val: 'Sentiment_Shift_Detected_X_Feed' }
  ]);
  
  const endRef = useRef(null);

  const rawLogs = [
    { cmd: 'AUTO_TRADE', val: 'Buy_0.5_BTC_Market_Price' },
    { cmd: 'SENTIMENT', val: '92%_Confidence_Bullish' },
    { cmd: 'ORACLE', val: 'Prediction_Market_Gap_Found_Poly' },
    { cmd: 'WORKFLOW', val: 'Executing_High_Volatility_Protocol' },
    { cmd: 'API', val: 'Data_Ingested_Successfully' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const nextLog = rawLogs[Math.floor(Math.random() * rawLogs.length)];
      setLogs(prev => [...prev.slice(-40), { 
        ts: new Date().toLocaleTimeString().split(' ')[0], 
        ...nextLog 
      }]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="terminal-pane">
      <div className="panel-title">AI Execution Engine Logs</div>
      <div className="terminal-scroller">
        {logs.map((log, i) => (
          <div key={i} className="terminal-line">
            <span className="ts">[{log.ts}]</span>
            <span className="cmd">{log.cmd}</span>
            <span className="val">{log.val}</span>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <style>{`
        .terminal-pane { height: 100%; display: flex; flex-direction: column; }
        .terminal-scroller { flex: 1; overflow-y: auto; background: rgba(0,0,0,0.3); padding: 8px; border-radius: 4px; }
      `}</style>
    </div>
  );
};

export default TerminalFeed;
