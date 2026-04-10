import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, MapPin, User, Tag } from 'lucide-react';
import './SchedulePage.css';

const SchedulePage = () => {
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/schedule')
      .then(res => res.json())
      .then(data => setSchedule(data))
      .catch(err => console.warn("Backend API offline."));
  }, []);

  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 2rem' }}>
      <div className="page-header text-center" style={{ marginBottom: '4rem' }}>
        <h1 className="text-gradient">Conference Schedule</h1>
        <p>Plan your days and discover inspiring talks</p>
      </div>

      <div className="schedule-timeline">
        {schedule.map((session, index) => (
          <div className="schedule-card glass-panel" key={session.id}>
            <div className="time-col">
              <span className="time-text">{session.time}</span>
            </div>
            <div className="content-col">
              <div className="session-badges">
                <span className={`badge ${session.type === 'Keynote' ? 'badge-success' : 'badge-info'}`}>
                  {session.type}
                </span>
                <span className="track-tag">
                  <MapPin size={14} /> {session.track}
                </span>
              </div>
              <h3 className="session-title">{session.title}</h3>
              <div className="speaker-info">
                <User size={16} />
                <span>{session.speaker}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SchedulePage;
