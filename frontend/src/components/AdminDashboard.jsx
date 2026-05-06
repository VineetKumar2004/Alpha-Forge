import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/applications');
      if (!response.ok) throw new Error('Failed to fetch applications');
      const data = await response.json();
      setApplications(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const selectedApp = applications.find(app => app.id === selectedId);

  if (loading) {
    return (
      <div className="admin-container" style={{ display: 'flex', height: '100vh', background: 'var(--bg)' }}>
        <div className="left-panel" style={{ width: '380px', borderRight: '1px solid var(--border)' }}>
          {Array(5).fill(0).map((_, i) => <div key={i} className="skeleton"></div>)}
        </div>
        <div className="right-panel" style={{ flex: 1, padding: '32px' }}>
          <div className="placeholder">Loading applications...</div>
        </div>
      </div>
    );
  }

  const filteredApps = applications.filter(app => {
    const matchesSearch = 
      app.name_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.timezone.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      statusFilter === 'all' || 
      (statusFilter === 'ai-native' && app.ai_native === 'Yes') ||
      (statusFilter === 'not-ai-native' && app.ai_native === 'No');

    return matchesSearch && matchesFilter;
  });

  const getStats = () => {
    const aiNative = applications.filter(a => a.ai_native === 'Yes').length;
    const now = new Date();
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisWeek = applications.filter(a => new Date(a.submitted_at) > lastWeek).length;
    const today = applications.filter(a => new Date(a.submitted_at).toDateString() === now.toDateString()).length;
    return { total: applications.length, aiNative, thisWeek, today };
  };

  const stats = getStats();

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatDateTime = (dateStr) => {
    const date = new Date(dateStr);
    return `Submitted ${formatDate(dateStr)} at ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
  };

  const renderContentWithLinks = (content) => {
    if (!content) return '';
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return content.split(urlRegex).map((part, i) => {
      if (part.match(urlRegex)) {
        return <a key={i} href={part} target="_blank" rel="noreferrer" className="detail-link">{part}</a>;
      }
      return part;
    });
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="admin-header-left">
          <span className="admin-tag">Admin</span>
          <h1 className="admin-title">Applications</h1>
          <span className="count-badge">{applications.length}</span>
        </div>
        <button className="back-btn" onClick={() => window.location.hash = ''}>
          ← Back to Site
        </button>
      </header>

      <div className="stats-row">
        <div className="stat-box">
          <span className="stat-num">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{stats.aiNative}</span>
          <span className="stat-label">AI Native</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{stats.thisWeek}</span>
          <span className="stat-label">This Week</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{stats.today}</span>
          <span className="stat-label">Today</span>
        </div>
      </div>

      <div className="search-filter-bar">
        <input 
          type="text" 
          placeholder="Search by name, email, timezone..." 
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${statusFilter === 'ai-native' ? 'active' : ''}`}
            onClick={() => setStatusFilter('ai-native')}
          >
            AI Native
          </button>
          <button 
            className={`filter-btn ${statusFilter === 'not-ai-native' ? 'active' : ''}`}
            onClick={() => setStatusFilter('not-ai-native')}
          >
            Not AI Native
          </button>
        </div>
      </div>

      <div className="admin-content">
        <div className="left-panel">
          {loading ? (
            Array(5).fill(0).map((_, i) => <div key={i} className="skeleton"></div>)
          ) : error ? (
            <div className="admin-error">{error}</div>
          ) : (
            filteredApps.map(app => (
              <div 
                key={app.id} 
                className={`app-row ${selectedId === app.id ? 'selected' : ''}`}
                onClick={() => setSelectedId(app.id)}
              >
                <div className="app-row-top">
                  <span className="app-name">{app.name_email.split('\n')[0]}</span>
                  <span className="app-date">{formatDate(app.submitted_at)}</span>
                </div>
                <div className="app-row-bottom">
                  <span className="app-timezone">{app.timezone}</span>
                  {app.ai_native === 'Yes' && <span className="ai-badge">AI ✓</span>}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="right-panel">
          {!selectedId || !selectedApp ? (
            <div className="placeholder">← Select an application to review</div>
          ) : (
            <div className="app-detail">
              <h2 className="detail-name">{selectedApp.name_email}</h2>
              <div className="detail-ts">{formatDateTime(selectedApp.submitted_at)}</div>

              <div className="detail-tags">
                <span className="detail-tag">{selectedApp.timezone}</span>
                <span className={`detail-tag ${selectedApp.ai_native === 'Yes' ? 'green' : 'red'}`}>
                  AI Native: {selectedApp.ai_native}
                </span>
                <span className="detail-tag">{selectedApp.years_experience} Experience</span>
              </div>

              <section className="detail-section">
                <label>Social Media</label>
                <div className="detail-text">{renderContentWithLinks(selectedApp.social_media)}</div>
              </section>

              <section className="detail-section">
                <label>Work Experience</label>
                <div className="detail-text">{selectedApp.work_experience}</div>
              </section>

              <section className="detail-section">
                <label>Technical Projects</label>
                <div className="detail-text">{selectedApp.technical_projects}</div>
              </section>

              <section className="detail-section">
                <label>Links to Work</label>
                <div className="detail-text">{renderContentWithLinks(selectedApp.work_links)}</div>
              </section>

              <section className="detail-section">
                <label>Financial Markets Familiarity</label>
                <div className="detail-text">{selectedApp.financial_markets}</div>
              </section>

              <section className="detail-section">
                <label>What Makes Them Stand Out</label>
                <div className="detail-text">{selectedApp.stand_out}</div>
              </section>

              <section className="detail-section" style={{ borderBottom: 'none' }}>
                <label>Why Work With Us</label>
                <div className="detail-text">{selectedApp.why_work_with_us}</div>
              </section>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .admin-container {
          display: flex;
          flex-direction: column;
          height: 100vh;
          background: var(--bg);
        }
        .admin-header {
          position: sticky;
          top: 0;
          z-index: 10;
          background: rgba(10, 10, 15, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
          padding: 16px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .admin-header-left {
          display: flex;
          align-items: center;
        }
        .admin-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent);
          background: var(--accent-dim);
          padding: 4px 10px;
          border-radius: 4px;
          margin-right: 12px;
        }
        .admin-title {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 0;
        }
        .count-badge {
          background: var(--accent-dim);
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 3px 10px;
          border-radius: 4px;
          margin-left: 8px;
        }
        .back-btn {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          background: none;
          border: none;
          cursor: pointer;
          transition: var(--transition);
        }
        .back-btn:hover { color: var(--accent); }

        .stats-row {
          display: flex;
          border-bottom: 1px solid var(--border);
          background: var(--bg-card);
        }
        .stat-box {
          flex: 1;
          padding: 20px 32px;
          border-right: 1px solid var(--border);
          text-align: center;
        }
        .stat-num {
          display: block;
          font-family: var(--font-display);
          font-size: 32px;
          font-weight: 900;
          color: var(--accent);
        }
        .stat-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 4px;
          display: block;
        }

        .search-filter-bar {
          padding: 16px 24px;
          border-bottom: 1px solid var(--border);
          display: flex;
          gap: 12px;
        }
        .search-input {
          flex: 1;
          background: var(--bg-input);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 10px 14px;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 14px;
          outline: none;
        }
        .search-input:focus { border-color: var(--border-focus); }
        .filter-buttons { display: flex; gap: 8px; }
        .filter-btn {
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 8px 14px;
          border-radius: 6px;
          cursor: pointer;
          border: 1px solid var(--border);
          background: none;
          color: var(--text-muted);
          transition: var(--transition);
        }
        .filter-btn.active {
          background: var(--accent-dim);
          border-color: var(--accent);
          color: var(--accent);
        }

        .admin-content {
          display: flex;
          flex: 1;
          overflow: hidden;
        }
        .left-panel {
          width: 380px;
          min-width: 380px;
          border-right: 1px solid var(--border);
          overflow-y: auto;
        }
        .admin-error {
          padding: 40px;
          text-align: center;
          font-family: var(--font-mono);
          color: var(--error);
        }
        .app-row {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border);
          cursor: pointer;
          transition: var(--transition);
        }
        .app-row:hover { background: var(--bg-card); }
        .app-row.selected {
          background: rgba(0, 255, 136, 0.05);
          border-left: 3px solid var(--accent);
        }
        .app-row-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 4px;
        }
        .app-name {
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 240px;
        }
        .app-date {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
        }
        .app-row-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .app-timezone {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
        }
        .ai-badge {
          background: rgba(0, 255, 136, 0.1);
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 10px;
          padding: 2px 8px;
          border-radius: 3px;
        }

        .right-panel {
          flex: 1;
          overflow-y: auto;
          padding: 32px;
        }
        .placeholder {
          text-align: center;
          font-family: var(--font-mono);
          font-size: 14px;
          color: var(--text-dim);
          margin-top: 80px;
        }
        .detail-name {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 900;
          margin-bottom: 4px;
        }
        .detail-ts {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 20px;
        }
        .detail-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 32px;
        }
        .detail-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 4px;
          background: var(--bg-input);
          border: 1px solid var(--border);
          color: var(--text-muted);
        }
        .detail-tag.green { color: var(--accent); border-color: var(--accent); background: var(--accent-dim); }
        .detail-tag.red { color: var(--error); border-color: var(--error); background: rgba(255, 77, 109, 0.1); }

        .detail-section {
          margin-bottom: 28px;
          padding-bottom: 28px;
          border-bottom: 1px solid var(--border);
        }
        .detail-section label {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 10px;
          display: block;
        }
        .detail-text {
          font-family: var(--font-body);
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.75;
          white-space: pre-wrap;
        }
        .detail-link {
          color: var(--accent);
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
