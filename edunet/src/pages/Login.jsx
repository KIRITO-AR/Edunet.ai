import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, UserCheck, Shield, Eye, EyeOff, User, Phone, MapPin } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'student'
  });
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'student',
    phone: '',
    location: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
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

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      // In a real app, this would be an API call
      // For demo purposes, we'll simulate registration
      const newUser = {
        id: Date.now(),
        name: registerData.name,
        email: registerData.email,
        password: registerData.password,
        userType: registerData.userType,
        phone: registerData.phone,
        location: registerData.location,
        studentId: registerData.userType === 'student' ? `STU${Date.now().toString().slice(-6)}` : null,
        role: registerData.userType === 'admin' ? 'Administrator' : null,
        dateJoined: new Date().toISOString().split('T')[0],
        enrolledCourses: [],
        completedCourses: [],
        totalSpent: 0,
        status: 'Active'
      };

      // Simulate successful registration
      alert(`Account created successfully! You can now login with:\nEmail: ${registerData.email}\nPassword: ${registerData.password}`);
      
      // Reset form and switch to login
      setRegisterData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        userType: 'student',
        phone: '',
        location: ''
      });
      setIsRegistering(false);
      setError('');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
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

          {!isRegistering ? (
            <>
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

          <div className="register-section">
            <p className="register-text">Don't have an account?</p>
            <button
              type="button"
              className="register-toggle-btn"
              onClick={() => setIsRegistering(true)}
            >
              Create New Account
            </button>
          </div>
        </>
      ) : (
        // Registration Form
        <form onSubmit={handleRegister} className="register-form">
          <div className="user-type-selector">
            <button
              type="button"
              className={`user-type-btn ${registerData.userType === 'student' ? 'active' : ''}`}
              onClick={() => setRegisterData({ ...registerData, userType: 'student' })}
            >
              <UserCheck size={20} />
              Student
            </button>
            <button
              type="button"
              className={`user-type-btn ${registerData.userType === 'admin' ? 'active' : ''}`}
              onClick={() => setRegisterData({ ...registerData, userType: 'admin' })}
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
            <label htmlFor="register-name">Full Name</label>
            <div className="input-with-icon">
              <User size={20} className="input-icon" />
              <input
                type="text"
                id="register-name"
                name="name"
                value={registerData.name}
                onChange={handleRegisterChange}
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Email Address</label>
            <div className="input-with-icon">
              <Mail size={20} className="input-icon" />
              <input
                type="email"
                id="register-email"
                name="email"
                value={registerData.email}
                onChange={handleRegisterChange}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-phone">Phone Number</label>
            <div className="input-with-icon">
              <Phone size={20} className="input-icon" />
              <input
                type="tel"
                id="register-phone"
                name="phone"
                value={registerData.phone}
                onChange={handleRegisterChange}
                placeholder="Enter your phone number"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-location">Location</label>
            <div className="input-with-icon">
              <MapPin size={20} className="input-icon" />
              <input
                type="text"
                id="register-location"
                name="location"
                value={registerData.location}
                onChange={handleRegisterChange}
                placeholder="Enter your location (City, Country)"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Password</label>
            <div className="input-with-icon">
              <Lock size={20} className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                id="register-password"
                name="password"
                value={registerData.password}
                onChange={handleRegisterChange}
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

          <div className="form-group">
            <label htmlFor="register-confirm-password">Confirm Password</label>
            <div className="input-with-icon">
              <Lock size={20} className="input-icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="register-confirm-password"
                name="confirmPassword"
                value={registerData.confirmPassword}
                onChange={handleRegisterChange}
                placeholder="Confirm your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="register-section">
            <p className="register-text">Already have an account?</p>
            <button
              type="button"
              className="register-toggle-btn"
              onClick={() => setIsRegistering(false)}
            >
              Sign In Instead
            </button>
          </div>
        </form>
      )}
        </div>
      </div>
    </div>
  );
};

export default Login;
