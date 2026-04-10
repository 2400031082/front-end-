import React, { useState, useEffect } from 'react';
import { Users, FileText, Calendar as CalendarIcon, CheckCircle, XCircle } from 'lucide-react';
import './Dashboard.css';

const AdminDashboard = () => {
  const [subs, setSubs] = useState([]);
  const [regs, setRegs] = useState([]);
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    // Fetch submissions, schedules, and registrations from API
    Promise.all([
      fetch('http://localhost:8080/api/submissions').then(res => res.json()),
      fetch('http://localhost:8080/api/registrations').then(res => res.json()),
      fetch('http://localhost:8080/api/schedule').then(res => res.json())
    ]).then(([subData, regData, schedData]) => {
      setSubs(subData);
      setRegs(regData);
      setSchedule(schedData);
    }).catch(err => console.warn("Backend API offline, displaying no data."));
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:8080/api/submissions/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStatus)
      });
      if (response.ok) {
        setSubs(subs.map(sub => sub.id === id ? { ...sub, status: newStatus } : sub));
      }
    } catch (e) {
      console.error("Failed to update status");
    }
  };

  return (
    <div className="container animate-fade-in dashboard-container">
      <div className="dashboard-header">
        <h2>Admin Overview</h2>
        <p>Coordinate conference logistics, reviews, and schedules</p>
      </div>

      <div className="grid-cols-3 mb-4" style={{ marginBottom: '2rem' }}>
        <div className="glass-panel dashboard-card flex-center flex-col text-center">
          <Users size={32} className="text-accent mb-2" />
          <h3>{regs.length}</h3>
          <p className="text-secondary">Total Registrations</p>
        </div>
        <div className="glass-panel dashboard-card flex-center flex-col text-center">
          <FileText size={32} className="text-accent mb-2" />
          <h3>{subs.length}</h3>
          <p className="text-secondary">Paper Submissions</p>
        </div>
        <div className="glass-panel dashboard-card flex-center flex-col text-center">
          <CalendarIcon size={32} className="text-accent mb-2" />
          <h3>{schedule.length}</h3>
          <p className="text-secondary">Scheduled Sessions</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main border-right">
          <div className="glass-panel dashboard-card">
            <h3 className="card-title">Pending Submissions Review</h3>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subs.map((sub) => (
                    <tr key={sub.id}>
                      <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {sub.title}
                      </td>
                      <td>
                        <span className={`badge ${
                          sub.status === 'Accepted' ? 'badge-success' : 
                          sub.status === 'Rejected' ? 'badge-danger' : 'badge-pending'
                        }`}>
                          {sub.status}
                        </span>
                      </td>
                      <td>
                        {sub.status === 'Pending' && (
                          <div className="flex-center" style={{ gap: '0.5rem', justifyContent: 'flex-start' }}>
                            <button className="btn btn-outline" style={{ padding: '0.4rem' }} onClick={() => handleStatusUpdate(sub.id, 'Accepted')}>
                              <CheckCircle size={16} className="text-success" style={{ color: '#10b981' }} />
                            </button>
                            <button className="btn btn-outline" style={{ padding: '0.4rem' }} onClick={() => handleStatusUpdate(sub.id, 'Rejected')}>
                              <XCircle size={16} className="text-danger" style={{ color: '#ef4444' }} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="dashboard-sidebar">
          <div className="glass-panel dashboard-card">
            <h3 className="card-title">Recent Registrations</h3>
            <ul className="info-list" style={{ marginTop: 0 }}>
              {regs.map(reg => (
                <li key={reg.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                  <div>
                    <strong>{reg.name}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{reg.type}</div>
                  </div>
                  <div>
                    <span className={`badge ${reg.status === 'Confirmed' ? 'badge-success' : 'badge-pending'}`} style={{ fontSize: '0.7rem' }}>
                      {reg.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <button className="btn btn-outline w-100 mt-2">View All Attendees</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
