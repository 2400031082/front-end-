import React from 'react';
import { ArrowRight, Sparkles, CheckCircle, Clock } from 'lucide-react';
import { conferenceData } from '../data/mockData';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container animate-fade-in">
      <section className="hero-section text-center">
        <div className="container flex-center flex-col hero-content">
          <div className="badge badge-info mb-4">
            <Sparkles size={14} style={{ display: 'inline', marginRight: '6px' }} />
            Registration Now Open
          </div>
          <h1 className="hero-title">
            <span className="text-gradient">{conferenceData.title}</span><br />
            The Future of Technology
          </h1>
          <p className="hero-description">{conferenceData.description}</p>
          
          <div className="hero-meta flex-center">
            <div className="meta-item glass-panel">
              <Clock size={20} className="meta-icon" />
              <span>{conferenceData.date}</span>
            </div>
            <div className="meta-item glass-panel">
              <span className="meta-dot"></span>
              <span>{conferenceData.location}</span>
            </div>
          </div>

          <div className="hero-actions flex-center">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Submit a Paper <ArrowRight size={18} />
            </Link>
            <Link to="/schedule" className="btn btn-outline btn-lg">
              View Schedule
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section container grid-cols-3">
        <div className="feature-card glass-panel">
          <CheckCircle className="feature-icon" size={32} />
          <h3>Call for Papers</h3>
          <p>Submit your research and ideas to present at the main stage. Peer reviews are currently active.</p>
        </div>
        <div className="feature-card glass-panel">
          <Clock className="feature-icon" size={32} />
          <h3>Interactive Sessions</h3>
          <p>Engage in deep-dive workshops, dynamic panels, and technology demos.</p>
        </div>
        <div className="feature-card glass-panel">
          <Sparkles className="feature-icon" size={32} />
          <h3>Global Networking</h3>
          <p>Connect with academics, industry leaders, and researchers from all around the globe.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
