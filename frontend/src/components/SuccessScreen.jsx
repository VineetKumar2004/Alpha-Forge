import React from 'react';

const SuccessScreen = () => {
  return (
    <div className="success-wrapper">
      <div className="check-circle">✓</div>
      
      <h2 className="success-heading">Application Submitted!</h2>
      <p className="success-body">
        Thank you for applying. We personally read every application and 
        will be in touch within 48–72 hours if you're a great fit.
      </p>

      <div className="info-card">
        <div className="info-row">
          <span className="bullet">—</span>
          <p>No automated filters — a real human reviews your application</p>
        </div>
        <div className="info-row">
          <span className="bullet">—</span>
          <p>Check your email in 48–72 hours for next steps</p>
        </div>
        <div className="info-row">
          <span className="bullet">—</span>
          <p>We may reach out via LinkedIn, X, or email for a brief intro call</p>
        </div>
      </div>

      <style>{`
        .success-wrapper {
          text-align: center;
          padding: 80px 24px;
          animation: fadeInUp 0.4s ease both;
        }
        .check-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(0,255,136,0.1);
          border: 2px solid var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 32px;
          font-size: 36px;
          color: var(--accent);
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .success-heading {
          font-family: var(--font-display);
          font-size: 40px;
          font-weight: 900;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        .success-body {
          font-family: var(--font-body);
          font-size: 17px;
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 440px;
          margin: 0 auto 40px;
        }
        .info-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px;
          text-align: left;
          max-width: 440px;
          margin: 0 auto;
        }
        .info-row {
          display: flex;
          gap: 12px;
          margin-bottom: 8px;
        }
        .info-row:last-child {
          margin-bottom: 0;
        }
        .bullet {
          color: var(--accent);
          font-family: var(--font-mono);
        }
        .info-row p {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.8;
        }
      `}</style>
    </div>
  );
};

export default SuccessScreen;
