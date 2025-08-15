import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, UserCheck, Shield, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'student'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password, formData.userType);
      
      if (result.success) {
        navigate(formData.userType === 'admin' ? '/admin' : '/dashboard');
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = (type) => {
    if (type === 'student') {
      setFormData({
        email: 'student@demo.com',
        password: 'password',
        userType: 'student'
      });
    } else {
      setFormData({
        email: 'admin@demo.com',
        password: 'admin123',
        userType: 'admin'
      });
    }
    setError('');
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="login-card">
          <div className="login-header">
            <div className="logo">
              <GraduationCap size={48} className="logo-icon" />
              <h1>EduNet.ai</h1>
            </div>
            <p className="subtitle">Empowering Education Through Technology</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="user-type-selector">
              <button
                type="button"
                className={`user-type-btn ${formData.userType === 'student' ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, userType: 'student' })}
              >
                <UserCheck size={20} />
                Student
              </button>
              <button
                type="button"
                className={`user-type-btn ${formData.userType === 'admin' ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, userType: 'admin' })}
              >
                <Shield size={20} />
                Admin
              </button>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-with-icon">
                <Mail size={20} className="input-icon" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <Lock size={20} className="input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="demo-section">
            <p className="demo-title">Try Demo Accounts:</p>
            <div className="demo-buttons">
              <button
                type="button"
                className="demo-btn student-demo"
                onClick={() => fillDemoCredentials('student')}
              >
                <UserCheck size={16} />
                Student Demo
              </button>
              <button
                type="button"
                className="demo-btn admin-demo"
                onClick={() => fillDemoCredentials('admin')}
              >
                <Shield size={16} />
                Admin Demo
              </button>
            </div>
            <div className="demo-credentials">
              <p><strong>Student:</strong> student@demo.com / password</p>
              <p><strong>Admin:</strong> admin@demo.com / admin123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
