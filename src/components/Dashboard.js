import React from 'react';
import './Dashboard.css';

const reportData = [
  { id: 1, reportId: 'R-2024-001', date: '2024-02-15 14:32', location: 'Downtown Main St', status: 'Pending' },
  { id: 2, reportId: 'R-2024-002', date: '2024-02-15 12:18', location: 'Riverside Ave', status: 'Approved' },
  { id: 3, reportId: 'R-2024-003', date: '2024-02-14 09:45', location: 'North District', status: 'Rejected' },
  { id: 4, reportId: 'R-2024-004', date: '2024-02-14 08:22', location: 'Industrial Zone', status: 'Approved' },
  { id: 5, reportId: 'R-2024-005', date: '2024-02-13 16:55', location: 'Central Park', status: 'Pending' },
  { id: 6, reportId: 'R-2024-006', date: '2024-02-13 11:00', location: 'East Side', status: 'Rejected' },
  { id: 7, reportId: 'R-2024-007', date: '2024-02-12 07:30', location: 'West End', status: 'Rejected' },
  { id: 8, reportId: 'R-2024-008', date: '2024-02-12 05:12', location: 'Marina', status: 'Approved' },
  { id: 9, reportId: 'R-2024-009', date: '2024-02-11 18:40', location: 'South Gate', status: 'Pending' },
  { id: 10, reportId: 'R-2024-010', date: '2024-02-11 15:20', location: 'Highway 7', status: 'Approved' },
];

function Dashboard() {
  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Dashboard</h2>
      </div>

      <div className="dashboard-widgets-row">
        <div className="widget widget-chart">
          <div className="chart-placeholder">
            <svg viewBox="0 0 200 80" className="mini-chart">
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                points="0,60 25,50 50,45 75,35 100,40 125,25 150,30 175,20 200,15"
              />
            </svg>
            <p className="total-user1">number of users</p>
            <p className="total-user2">500</p>
          </div>
        </div>
        <div className="widget widget-percent">
          <div className="percent-circle">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg-card)" strokeWidth="10"/>
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--accent)" strokeWidth="10"
                strokeDasharray="264" strokeDashoffset="264 - (264 * 0.23)" strokeLinecap="round"
                transform="rotate(-90 50 50)"/>
            </svg>
            <span className="percent-value">23%</span>
          </div>
          <div className="percent-bar">
            <div className="percent-bar-fill" style={{ width: '45%' }}></div>
          </div>
          <p className="widget-meta">100 reports has been accepted today</p>
        </div>
        <div className="widget widget-total">
          <h3 className="widget-heading">Total Reports</h3>
          <p className="widget-number">455</p>
          <div className="percent-bar">
            <div className="percent-bar-fill" style={{ width: '70%' }}></div>
          </div>
        </div>
      </div>

      <div className="dashboard-panels-row">
        <div className="panel panel-activity">
          <h3 className="panel-title">Recent Activity</h3>
          <p className="panel-text">New flood alert reported in Downtown Main St. Water level rising. Response team notified.</p>
          <a href="#alerts" className="panel-link">Threat / Alert Feed</a>
          <p className="panel-text">Report R-2024-003 marked as Resolved. North District cleared.</p>
        </div>
        <div className="panel panel-reports">
          <h3 className="panel-title">Manage Reports</h3>
          <div className="panel-stat">
            <span className="panel-stat-label">Total pending report</span>
            <span className="panel-stat-value">100</span>
          </div>
          <button className="btn-small btn-view">View</button>
          <p className="panel-meta">73-40-288 • 300 items</p>
        </div>
        <div className="panel panel-resolved">
          <h3 className="panel-title">Alert Resolved</h3>
          <div className="panel-stat">
            <span className="panel-stat-label">Documentary</span>
            <span className="panel-stat-value">400%</span>
          </div>
          <button className="btn-small btn-new">New</button>
          <p className="panel-meta">78-0-200 • 90 items</p>
        </div>
      </div>

      <section className="manage-reports-section">
        <div className="section-header">
          <h2 className="section-title">2. Manage Reports</h2>
          <div className="search-bar">
            <input type="text" placeholder="Search reports..." className="search-input" />
            <button className="btn-search">Search</button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="reports-table">
            <thead>
              <tr>
                <th></th>
                <th>Report ID</th>
                <th>Date/Time</th>
                <th>Location / Type</th>
                <th>Under Review</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((row, i) => (
                <tr key={row.id} className={i % 2 === 1 ? 'striped' : ''}>
                  <td>{row.id}</td>
                  <td>{row.reportId}</td>
                  <td>{row.date}</td>
                  <td>{row.location}<br /><span className="table-type">{row.type}</span></td>
                  <td>Under Review</td>
                  <td>
                    <span className={`status-badge status-${row.status.toLowerCase().replace(' ', '-')}`}>
                      {row.status}
                    </span>
                    {row.status === "Pending" && (
                      <>
                        <button className="button-view">View</button>
                        <button className="button-Approved">Approved</button>
                        <button className="button-Reject">Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
