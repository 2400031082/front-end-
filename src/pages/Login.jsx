import React, { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return;
    
    try {
      const endpoint = isLogin ? 'http://localhost:8080/api/users/login' : 'http://localhost:8080/api/users/register';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const user = await response.json();
        // Route correctly based on db role
        if (user.role === 'ADMIN') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        const errorText = await response.text();
        alert('Authentication Error: ' + errorText);
      }
    } catch (error) {
      console.warn("Backend not reachable. Falling back to mock auth mode.");
      // Fallback local mock connection behavior
      if (formData.email.includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="login-container flex-center animate-fade-in">
      <div className="login-card glass-panel">
        <div className="login-header text-center">
          <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
          <p className="text-secondary">
            {isLogin 
              ? 'Enter your credentials to access your portal' 
              : 'Join SummitSpace to participate in events'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group input-with-icon">
            <Mail className="input-icon text-secondary" size={20} />
            <input 
              type="email" 
              className="form-input" 
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="form-group input-with-icon">
            <Lock className="input-icon text-secondary" size={20} />
            <input 
              type="password" 
              className="form-input" 
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-4">
            {isLogin ? 'Sign In' : 'Sign Up'} <ArrowRight size={18} />
          </button>
        </form>

        <div className="login-footer text-center mt-4">
          <p className="text-secondary">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button className="text-link" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
          <div className="mock-note mt-4 badge badge-info">
            Tip: Use "admin@test.com" to route to Admin, or anything else to route to Participant.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
