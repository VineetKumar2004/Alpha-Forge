import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-gradient-line"></div>
      
      <div className="footer-body">
        <div className="footer-left">
          <div className="footer-logo">ALPHA<span className="accent">▲</span>FORGE</div>
          <p className="footer-tagline">AI workflow engineering for financial markets.</p>
          <p className="footer-copyright">© 2025 AlphaForge. Confidential.</p>
        </div>

        <div className="footer-right">
          <div className="footer-powered-label">Powered by</div>
          <div className="tech-pills">
            <span className="tech-pill">React</span>
            <span className="tech-pill">Node.js</span>
            <span className="tech-pill">MySQL</span>
            <span className="tech-pill">Express</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-wrapper {
          margin-top: 100px;
        }
        .footer-gradient-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--accent-green), var(--accent-amber), var(--accent-green), transparent);
          background-size: 200% 100%;
          animation: gradientShift 3s linear infinite;
        }
        .footer-body {
          background: var(--bg-card);
          padding: 60px 24px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          max-width: 1200px;
          margin: 0 auto;
        }
        .footer-logo {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 900;
          letter-spacing: 1px;
        }
        .footer-logo .accent { color: var(--accent-green); margin: 0 2px; }
        .footer-tagline {
          font-size: 13px;
          color: var(--text-muted);
          margin-top: 6px;
        }
        .footer-copyright {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-dim);
          margin-top: 16px;
        }
        .footer-powered-label {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent-green);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 12px;
          text-align: right;
        }
        .tech-pills {
          display: flex;
          gap: 8px;
          justify-content: flex-end;
          flex-wrap: wrap;
        }
        .tech-pill {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
        }
        .tech-pill:not(:last-child)::after {
          content: '·';
          margin-left: 8px;
        }

        @media (max-width: 640px) {
          .footer-body { flex-direction: column; gap: 40px; text-align: left; }
          .footer-powered-label { text-align: left; }
          .tech-pills { justify-content: flex-start; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
