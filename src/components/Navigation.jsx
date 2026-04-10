import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Calendar, User, Shield } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navbar glass-panel">
      <div className="container flex-between nav-content">
        <div className="nav-logo">
          <Compass className="logo-icon" size={28} />
          <span>SummitSpace</span>
        </div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <Compass size={18} /> Home
          </NavLink>
          <NavLink to="/schedule" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <Calendar size={18} /> Schedule
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <User size={18} /> Participant
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <Shield size={18} /> Admin
          </NavLink>
        </div>
        <div className="nav-actions">
          <NavLink to="/login" className="btn btn-primary" style={{ textDecoration: 'none' }}>Login / Register</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
