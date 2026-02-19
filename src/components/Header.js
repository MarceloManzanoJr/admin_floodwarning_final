import React from 'react';
import './Header.css';

function Header({ onLogout }) {
  return (
    <header className="header">
      <div className="header-left">
        {/* temporary lang to */}
        <div className="logo-icon">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 2L38 12V28L20 38L2 28V12L20 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M20 8L30 14V26L20 32L10 26V14L20 8Z" fill="currentColor" opacity="0.6"/>
          </svg>
        </div>
        <h1 className="header-title">Flood Watch Admin Dashboard</h1>
      </div>
      <div className="header-center">
        <div className="status-item">
          <span className="status-icon">📋</span>
          <span className="status-label">Total Reports</span>
          <span className="status-value">10 new alerts</span>
        </div>
        <div className="status-item">
          <span className="status-icon">👥</span>
          <span className="status-label">Govt Active Users</span>
        </div>
        <div className="status-item">
          <span className="status-icon">🖥️</span>
          <span className="status-label">Active Server Users</span>
          <span className="status-dot status-offline" title="Offline"></span>
          <span className="status-dot status-active" title="Active"></span>
        </div>
      </div>
      <div className="header-right">
        <div className="admin-dropdown">
          <span>Admin View</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </div>
        <button type="button" className="btn-primary" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}

export default Header;
