import React from 'react';

const JobPosting = () => {
  const scrollToApply = () => {
    document.getElementById('apply-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="section">
      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-status">[ NOW HIRING ]</div>
          <h1 className="hero-title">
            Build the Future<br />
            of Financial<br />
            <span className="glow-text">Intelligence.</span>
          </h1>
          <p className="hero-subheading">
            We're hiring a full-stack AI engineer to build trading bots, prediction market systems, and AI-powered financial workflows. Remote. Full-time. High upside.
          </p>
          
          <div className="tag-row">
            <span className="pill-tag">Remote First</span>
            <span className="pill-tag">Full-Time</span>
            <span className="pill-tag">AI-Native</span>
            <span className="pill-tag">40 hrs/week</span>
            <span className="pill-tag">EU TZ Preferred</span>
          </div>

          <button className="btn-primary hero-cta" onClick={scrollToApply}>
            Apply Now — It's Free
          </button>
        </div>

        <div className="hero-right">
          <div className="job-card card">
            <div className="card-label">What You'll Build</div>
            
            <div className="feature-list">
              <div className="feature-item">
                <span className="bullet">▶</span>
                <div>
                  <strong>AI Trading Bots</strong>
                  <p>Automated systems using sentiment analysis, technical indicators, and execution APIs</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="bullet">▶</span>
                <div>
                  <strong>Prediction Market Bots</strong>
                  <p>Agents scanning Polymarket for edge using news + AI reasoning</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="bullet">▶</span>
                <div>
                  <strong>Financial Research Workflows</strong>
                  <p>RAG pipelines, SEC filing scrapers, real-time news analyzers</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="card-label" style={{ color: 'var(--accent-amber)' }}>Why Join Us</div>
            <div className="benefit-list">
              <div className="benefit-item">
                <span className="bullet-amber">◆</span>
                <div className="benefit-content">
                  <span className="benefit-name">Remote & Flexible</span>
                  <span className="benefit-desc">Set your own hours with PTO flexibility</span>
                </div>
              </div>
              <div className="benefit-item">
                <span className="bullet-amber">◆</span>
                <div className="benefit-content">
                  <span className="benefit-name">High Upside</span>
                  <span className="benefit-desc">Performance bonuses, KPIs, long-term partnership</span>
                </div>
              </div>
              <div className="benefit-item">
                <span className="bullet-amber">◆</span>
                <div className="benefit-content">
                  <span className="benefit-name">Full Infrastructure</span>
                  <span className="benefit-desc">We pay for all tools, compute, and resources</span>
                </div>
              </div>
              <div className="benefit-item">
                <span className="bullet-amber">◆</span>
                <div className="benefit-content">
                  <span className="benefit-name">Creative Freedom</span>
                  <span className="benefit-desc">Own your work with minimal limitations</span>
                </div>
              </div>
            </div>

            <div className="divider"></div>
            
            <div className="requirements-section">
              <div className="card-label-small">Requirements</div>
              <div className="req-pills">
                <span className="req-pill">Full-Stack Dev</span>
                <span className="req-pill">Security Best Practices</span>
                <span className="req-pill">No Vibe Coders</span>
                <span className="req-pill">EU TZ Crossover</span>
                <span className="req-pill">AI Familiar</span>
                <span className="req-pill">Markets Knowledge</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-container {
          display: grid;
          grid-template-columns: 1fr 440px;
          gap: 60px;
          margin-top: 40px;
        }
        .hero-status {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--accent-green);
          letter-spacing: 2px;
          margin-bottom: 24px;
          animation: pulse 2s ease-in-out infinite;
        }
        .hero-title {
          font-size: clamp(48px, 7vw, 88px);
          font-weight: 900;
          line-height: 0.95;
          margin-bottom: 24px;
        }
        .glow-text {
          color: var(--accent-green);
          text-shadow: 0 0 40px rgba(0,255,136,0.4);
        }
        .hero-subheading {
          font-size: 18px;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 520px;
        }
        .tag-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 24px;
        }
        .pill-tag {
          background: rgba(0,255,136,0.06);
          border: 1px solid rgba(0,255,136,0.2);
          color: var(--text-primary);
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 6px 14px;
          border-radius: 100px;
        }
        .hero-cta {
          margin-top: 32px;
        }
        
        .job-card {
          padding: 32px;
        }
        .card-label {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent-green);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }
        .feature-item {
          display: flex;
          gap: 12px;
          margin-bottom: 16px;
        }
        .bullet { color: var(--accent-green); font-family: var(--font-mono); }
        .feature-item strong { display: block; font-size: 14px; color: var(--text-primary); }
        .feature-item p { font-size: 13px; color: var(--text-muted); line-height: 1.4; margin-top: 4px; }
        
        .divider { height: 1px; background: var(--border); margin: 24px 0; }
        
        .benefit-item {
          display: flex;
          gap: 12px;
          margin-bottom: 12px;
        }
        .bullet-amber { color: var(--accent-amber); font-family: var(--font-mono); }
        .benefit-content { display: grid; grid-template-columns: 140px 1fr; }
        .benefit-name { font-weight: 700; font-size: 13px; color: var(--text-primary); }
        .benefit-desc { font-size: 13px; color: var(--text-muted); }
        
        .card-label-small {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent-amber);
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .req-pills { display: flex; flex-wrap: wrap; gap: 8px; }
        .req-pill {
          background: rgba(245,158,11,0.08);
          border: 1px solid rgba(245,158,11,0.2);
          color: var(--accent-amber);
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 4px 12px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default JobPosting;
