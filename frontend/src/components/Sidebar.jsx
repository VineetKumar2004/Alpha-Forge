import React from 'react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Market Intel', icon: '◰' },
    { id: 'workflows', label: 'AI Workflows', icon: '⚙' },
    { id: 'analytics', label: 'Strategy Stats', icon: '📊' },
    { id: 'content', label: 'Content Gen', icon: '✎' }
  ];

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <div className="logo-icon"></div>
        ALPHA<span>▲</span>FORGE
      </div>
      
      <nav className="nav-links">
        {menuItems.map(item => (
          <div 
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="connection-status">
          <div className="status-dot"></div>
          SECURE_NODE_01
        </div>
        <div className="wallet-pill">
          0x71...88b2
        </div>
      </div>

      <style>{`
        .sidebar-footer { padding: 32px 24px; border-top: 1px solid var(--border); }
        .connection-status { 
          font-family: var(--font-mono); font-size: 9px; color: var(--text-secondary); 
          display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
        }
        .status-dot { width: 6px; height: 6px; background: var(--accent); border-radius: 50%; box-shadow: 0 0 5px var(--accent); }
        .wallet-pill { 
          font-family: var(--font-mono); font-size: 10px; color: var(--accent); 
          background: var(--accent-dim); padding: 6px 12px; border-radius: 6px; border: 1px solid var(--accent);
          text-align: center;
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
