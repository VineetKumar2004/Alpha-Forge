import React from 'react';

const JobDescription = () => {
  return (
    <div className="card">
      <div className="desc-header">
        <div className="pulse-dot"></div>
        <span className="mono-label">About the role</span>
      </div>

      <div className="desc-body">
        <p>
          We are looking for a technical developer who can help build AI workflows 
          that can then be used for content.
        </p>
        <p style={{ marginTop: '1.2em' }}>
          Think: trading bots, AI prediction market bots, and other workflows where 
          AI can be used for financial analysis, research, and execution.
        </p>

        <span className="section-title">Who You Are</span>
        <ul className="bullet-list">
          <li>English-native (doesn't have to be your first language).</li>
          <li>Technical expertise - we're looking for a full-stack developer who can handle projects end-to-end by themselves.</li>
          <li>Self-driven, works well in a fast-paced environment.</li>
          <li>Proactive, curious to learn, and be on the cutting edge of AI/technology/market-related workflows.</li>
        </ul>

        <span className="section-title">Why Work With Us</span>
        <ul className="bullet-list">
          <li>Remote hours & PTO flexibility.</li>
          <li>Work alongside the top media specialists in one of the fastest-growing media companies in the world - valuable connections, networks, and lifetime opportunities (in this role, you'll collaborate very closely with Miles himself).</li>
          <li>Access to our infrastructure, compute, devs, tools, and more - we pay for everything you need to succeed in this role.</li>
          <li>Opportunity for upside, role growth, & long-term partnership.</li>
          <li>Performance-based growth (KPIs, bonuses).</li>
          <li>Creative ownership & freedom - this is a role where you have creative freedom with few limitations.</li>
        </ul>

        <span className="section-title">Requirements</span>
        <ul className="bullet-list">
          <li>Reliable workspace - WiFi, laptop, etc.</li>
          <li>Preferably crossover into European timezone hours.</li>
          <li>Full-time (40 hours/week).</li>
          <li>Professional technical and development expertise is REQUIRED - if you are a "vibe coder," this is probably not the role for you (unless you're very good). We need someone who understands proper security measures, best practices, etc.</li>
        </ul>
      </div>

      <style>{`
        .desc-header {
          background: var(--accent-dim);
          border: 1px solid rgba(0,255,136,0.18);
          border-radius: 8px;
          padding: 10px 16px;
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .pulse-dot {
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        .mono-label {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--accent);
          font-weight: 600;
        }
        .desc-body {
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.8;
          color: var(--text-muted);
        }
        .section-title {
          font-weight: 700;
          color: var(--text-primary);
          font-size: 15px;
          margin-top: 28px;
          margin-bottom: 10px;
          display: block;
        }
        .bullet-list {
          list-style: none;
          padding-left: 20px;
        }
        .bullet-list li {
          position: relative;
          margin-bottom: 8px;
        }
        .bullet-list li::before {
          content: "—";
          color: var(--accent);
          position: absolute;
          left: -20px;
        }
      `}</style>
    </div>
  );
};

export default JobDescription;
