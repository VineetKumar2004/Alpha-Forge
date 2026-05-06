import React from 'react';

const RoleDetailsPane = ({ setActiveTab }) => {
  return (
    <div className="role-details-pane">
      <div className="role-header">
        <div className="role-chip">OPEN_POSITION</div>
        <h1>AI Dev & Content Role</h1>
        <p className="role-subtitle">Join the elite engineering team at AlphaForge</p>
      </div>

      <div className="role-content">
        <section className="detail-section">
          <label>About the role</label>
          <p>
            We are looking for a technical developer who can help build AI workflows that can then be used for content.<br /><br />
            Think: trading bots, AI prediction market bots, and other workflows where AI can be used for financial analysis, research, and execution.
          </p>
        </section>

        <section className="detail-section">
          <label>Who You Are</label>
          <ul className="role-list">
            <li>English-native (doesn't have to be your first language).</li>
            <li>Technical expertise - we're looking for a full-stack developer who can handle projects end-to-end by themselves.</li>
            <li>Self-driven, works well in a fast-paced environment.</li>
            <li>Proactive, curious to learn, and be on the cutting edge of AI/technology/market-related workflows.</li>
          </ul>
        </section>

        <section className="detail-section">
          <label>Why Work With Us</label>
          <ul className="role-list">
            <li>Remote hours & PTO flexibility.</li>
            <li>Work alongside the top media specialists in one of the fastest-growing media companies in the world.</li>
            <li>Access to our infrastructure, compute, devs, tools, and more - we pay for everything you need to succeed.</li>
            <li>Opportunity for upside, role growth, & long-term partnership.</li>
            <li>Performance-based growth (KPIs, bonuses).</li>
            <li>Creative ownership & freedom - few limitations.</li>
          </ul>
        </section>

        <div className="role-footer-cta">
          <div className="cta-box">
            <p>Ready to build the future of Alpha?</p>
            <button className="btn-primary" onClick={() => setActiveTab('apply')}>
              INITIALIZE APPLICATION PROTOCOL
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .role-details-pane { padding: 40px; }
        .role-header { margin-bottom: 40px; border-bottom: 1px solid var(--border); padding-bottom: 24px; }
        .role-chip { 
          display: inline-block; background: rgba(0,255,136,0.1); color: var(--accent-green); 
          font-family: var(--font-mono); font-size: 10px; padding: 4px 10px; border-radius: 4px; margin-bottom: 16px;
        }
        .role-header h1 { font-size: 36px; margin-bottom: 8px; }
        .role-subtitle { font-size: 16px; color: var(--text-muted); }

        .detail-section { margin-bottom: 32px; }
        .detail-section label { 
          display: block; font-family: var(--font-mono); font-size: 11px; color: var(--accent-green); 
          text-transform: uppercase; margin-bottom: 12px; letter-spacing: 1px;
        }
        .detail-section p { font-size: 15px; color: var(--text-primary); line-height: 1.7; }
        
        .role-list { list-style: none; }
        .role-list li { 
          position: relative; padding-left: 20px; margin-bottom: 12px; 
          font-size: 14px; color: var(--text-primary); line-height: 1.6;
        }
        .role-list li::before {
          content: '▶'; position: absolute; left: 0; color: var(--accent-green); font-size: 10px; top: 4px;
        }

        .role-footer-cta { margin-top: 60px; }
        .cta-box { 
          background: var(--bg-card); border: 1px solid var(--border); padding: 32px; text-align: center; border-radius: 8px;
        }
        .cta-box p { font-family: var(--font-mono); font-size: 14px; margin-bottom: 20px; color: var(--text-muted); }
      `}</style>
    </div>
  );
};

export default RoleDetailsPane;
