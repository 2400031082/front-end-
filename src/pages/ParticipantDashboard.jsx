import React, { useState, useEffect } from 'react';
import { mockSubmissions } from '../data/mockData';
import { FileText, Send, Ticket, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const ParticipantDashboard = () => {
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const [formData, setFormData] = useState({ title: '', abstract: '' });

  useEffect(() => {
    // Try to load real data from SQL
    fetch('http://localhost:8080/api/submissions')
      .then(res => res.json())
      .then(data => setSubmissions(data))
      .catch(err => console.warn("Backend API offline. Showing local mock data."));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;
    
    const newSubmission = {
      title: formData.title,
      abstractText: formData.abstract,
      status: 'Pending',
      submittedAt: new Date().toISOString().split('T')[0]
    };
    
    try {
      const response = await fetch('http://localhost:8080/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSubmission)
      });
      if (response.ok) {
        const savedData = await response.json();
        setSubmissions([...submissions, savedData]);
        setFormData({ title: '', abstract: '' });
      }
    } catch (error) {
      // Fallback if backend offline
      newSubmission.id = `SUB-${104 + submissions.length}`;
      setSubmissions([...submissions, newSubmission]);
      setFormData({ title: '', abstract: '' });
    }
  };

  return (
    <div className="container animate-fade-in dashboard-container">
      <div className="dashboard-header">
        <h2>Participant Dashboard</h2>
        <p>Manage your submissions and conference registration</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="glass-panel dashboard-card">
            <h3 className="card-title flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
              <Send size={20} className="text-accent" />
              Submit a New Paper
            </h3>
            <form onSubmit={handleSubmit} className="submission-form">
              <div className="form-group">
                <label className="form-label">Paper Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter your research title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Abstract</label>
                <textarea 
                  className="form-input" 
                  rows="4" 
                  placeholder="Provide a brief summary of your work"
                  value={formData.abstract}
                  onChange={(e) => setFormData({...formData, abstract: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Submit Abstract</button>
            </form>
          </div>

          <div className="glass-panel dashboard-card mt-4">
            <h3 className="card-title flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
              <FileText size={20} className="text-accent" />
              My Submissions
            </h3>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((sub) => (
                    <tr key={sub.id}>
                      <td>{sub.id}</td>
                      <td>{sub.title}</td>
                      <td>{sub.submittedAt}</td>
                      <td>
                        <span className={`badge ${
                          sub.status === 'Accepted' ? 'badge-success' : 
                          sub.status === 'Pending' ? 'badge-pending' : 'badge-info'
                        }`}>
                          {sub.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {submissions.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center">No submissions yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="dashboard-sidebar">
          <div className="glass-panel dashboard-card status-card">
            <div className="status-icon-wrapper">
              <Ticket size={32} />
            </div>
            <h3>Registration Status</h3>
            <div className="status-badge badge-pending mt-2">Pending Payment</div>
            <p className="status-desc mt-2">Complete your payment to secure your ticket for the event.</p>
            <button className="btn btn-primary w-100 mt-4">Proceed to Checkout</button>
          </div>

          <div className="glass-panel dashboard-card info-card mt-4">
            <AlertCircle className="mb-2 text-accent" />
            <h4>Important Dates</h4>
            <ul className="info-list">
              <li><strong>Submission Deadline:</strong> May 15, 2026</li>
              <li><strong>Notification:</strong> June 30, 2026</li>
              <li><strong>Event Date:</strong> Oct 15-17, 2026</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParticipantDashboard;
