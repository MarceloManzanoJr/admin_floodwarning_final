import React, { useState } from 'react';
import './pages.css';
import './LiveMonitor.css';

function LiveMonitor() {
  const [mainStationOn, setMainStationOn] = useState(true);

  return (
    <main className="live-monitor page-content">
      <h1 className="page-title">Live Monitor</h1>

      {/* Top: Video + Sensor cards */}
      <div className="live-monitor-top">
        <div className="live-video-card">
          <div className="live-video-header">
            <span className="live-badge">LIVE</span>
            <div className="live-audience-dropdown">
              <span>Main post</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>
          </div>
          <div className="live-video-area">
            <div className="live-video-placeholder" />
          </div>
          <div className="live-video-controls">
            <button type="button" className="live-ctrl-btn" aria-label="Play/Pause">▶</button>
            <button type="button" className="live-ctrl-btn" aria-label="Volume">🔊</button>
            <button type="button" className="live-ctrl-btn" aria-label="Settings">⚙</button>
            <div className="live-ctrl-spacer" />
            <button type="button" className="live-ctrl-btn live-ctrl-clip">
            </button>
            <button type="button" className="live-ctrl-btn" aria-label="Full screen">⛶</button>
          </div>
        </div>
        <div className="live-sensor-column">
          <div className="live-auto-capture">
            <span className="live-camera-icon">📷</span>
            <span>Auto-Capture (Every 30min)</span>
            <label className="live-toggle">
              <input
                type="checkbox"
                checked={mainStationOn}
                onChange={(e) => setMainStationOn(e.target.checked)}
              />
              <span className="Auto-capture" />
            </label>
          </div>
          
          <div className="live-card live-sensor-status">
            <h3 className="live-card-title">Sensor Status</h3>
            <p className="live-card-row"><span className="live-label">Location:</span> Sesican main post</p>
            <p className="live-card-row"><span className="live-label">Date:</span> Tuesday, February 18, 2026</p>
            <p className="live-card-row"><span className="live-label">Time:</span> 12:27</p>
            <p className="live-card-row">
              <span className="live-label">Current Status:</span>
              <span className="live-status-end">End</span>
            </p>
          </div>
          <div className="live-card live-water-level">
            <h3 className="live-card-title">Water Level</h3>
            <p className="live-value-green">+0.3m</p>
            <p className="live-card-row">Status: Rising NOH</p>
            <p className="live-card-row">Safety: safe</p>
          </div>
          <div className="live-card live-tide">
            <h3 className="live-card-title">Tide Status</h3>
            <p className="live-card-row">High at 10:29 am</p>
          </div>
        </div>
      </div>

      {/* Main Station Core */}
      <div className="live-station-row">
        <div className="live-card live-station-core">
          <div className="live-station-content">
            <div className="live-station-icon">🖥️</div>
            <div>
              <p className="live-station-label">Main Station Core</p>
              <p className="live-station-online">Online</p>
            </div>
            <label className="live-toggle">
              <input
                type="checkbox"
                checked={mainStationOn}
                onChange={(e) => setMainStationOn(e.target.checked)}
              />
              <span className="live-toggle-slider" />
            </label>
          </div>
        </div>
      </div>

      {/* Bottom: System Overview + Water Level Graph */}
      <div className="live-monitor-bottom">
        <div className="live-system-overview">
          <h3 className="live-panel-title">System Overview</h3>
          <div className="live-gauges">
            <div className="live-gauge">
              <div className="live-gauge-circle live-gauge-green">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg-sidebar)" strokeWidth="10"/>
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="10"
                    strokeDasharray="264" strokeDashoffset="264 - (264 * 0.98)" strokeLinecap="round"
                    transform="rotate(-90 50 50)"/>
                </svg>
                <span>98%</span>
              </div>
              <span className="live-gauge-label">Inner Temp</span>
            </div>
            <div className="live-gauge">
              <div className="live-gauge-circle live-gauge-orange">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg-sidebar)" strokeWidth="10"/>
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="10"
                    strokeDasharray="264" strokeDashoffset="264 - (264 * 0.36)" strokeLinecap="round"
                    transform="rotate(-90 50 50)"/>
                </svg>
                <span>36%</span>
              </div>
              <span className="live-gauge-label">Humidity</span>
            </div>
            <div className="live-gauge">
              <div className="live-gauge-circle live-gauge-red">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg-sidebar)" strokeWidth="10"/>
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="10"
                    strokeDasharray="264" strokeDashoffset="264 - (264 * 0.76)" strokeLinecap="round"
                    transform="rotate(-90 50 50)"/>
                </svg>
                <span>76%</span>
              </div>
              <span className="live-gauge-label">Pump Status</span>
            </div>
          </div>
          <button type="button" className="live-btn-send-alert">Send Alert</button>
          <div className="live-sensor-health">
            <p className="live-card-row"><span className="live-label">Sensor Health:</span> Normal</p>
            <p className="live-card-row"><span className="live-label">Last Maintenance:</span> 2024-10-25</p>
          </div>
          <div className="live-system-log">
            <h4 className="live-log-title">[System Log]</h4>
            <div className="live-log-entries">
              <p>Inner Temp (Unit: Celsius (C))</p>
              <p>Sesican Core: Internal Air Level: 08:17:24/7.202618</p>
              <p>Normalts</p>
            </div>
          </div>
        </div>
        <div className="live-graph-panel">
          <h3 className="live-panel-title">Water Level</h3>
          <div className="live-graph-wrap">
            <svg className="live-water-graph" viewBox="0 0 400 180" preserveAspectRatio="none">
              <defs>
                <linearGradient id="waterFill" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.05"/>
                </linearGradient>
              </defs>
              <polyline
                fill="url(#waterFill)"
                stroke="none"
                points="0,180 40,150 80,120 120,100 160,90 200,70 240,85 280,95 320,80 360,60 400,50 400,180 0,180"
              />
              <polyline
                fill="none"
                stroke="#ef4444"
                strokeWidth="2"
                points="0,180 40,150 80,120 120,100 160,90 200,70 240,85 280,95 320,80 360,60 400,50"
              />
            </svg>
          </div>
          <div className="live-graph-actions">
            <button type="button" className="live-btn-secondary">Download Logs (.CSV)</button>
            <button type="button" className="live-btn-secondary">View Detailed Report</button>
          </div>
          <div className="live-date-select">
            <span>On February 14</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </div>
        </div>
      </div>
    </main>
  );
}

export default LiveMonitor;
