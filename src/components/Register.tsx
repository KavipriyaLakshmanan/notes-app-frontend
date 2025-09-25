// src/components/Register.tsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { validationUtils } from '../utils/validation';

// Material-UI Icons
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import GoogleIcon from '@mui/icons-material/Google';
import type { AuthResponse, RegisterCredentials, ValidationErrors } from '../types';

const Register: React.FC = () => {
  const [credentials, setCredentials] = useState<RegisterCredentials>({
    username: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const formErrors = validationUtils.validateRegisterForm(credentials);
    setErrors(formErrors);
    
    // Mark all fields as touched
    setTouched({
      username: true,
      email: true,
      password: true,
    });

    // Check if there are any errors
    if (Object.keys(formErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const authData: AuthResponse = await authAPI.register(credentials);
      
      // Store authentication data
      localStorage.setItem('token', authData.token);
      localStorage.setItem('user', JSON.stringify(authData.user));
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (err: any) {
      setErrors({ 
        email: err.response?.data?.error || 'Registration failed. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name as keyof ValidationErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }

    // Mark field as touched
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validate individual field
    const fieldErrors = validationUtils.validateRegisterForm(credentials);
    setErrors(prev => ({
      ...prev,
      [name]: fieldErrors[name as keyof ValidationErrors]
    }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const isFieldValid = (fieldName: string) => {
    return touched[fieldName] && !errors[fieldName as keyof ValidationErrors];
  };

  const isFieldInvalid = (fieldName: string) => {
    return touched[fieldName] && errors[fieldName as keyof ValidationErrors];
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h2 className="auth-title">
            <PersonIcon className="header-icon" />
            Create Account
          </h2>
          
          <div className="gmail-notice">
            <GoogleIcon className="gmail-icon" />
            <span>Only Gmail addresses are accepted for registration</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                <PersonIcon className="label-icon" />
                Username:
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`form-input ${isFieldValid('username') ? 'valid' : ''} ${isFieldInvalid('username') ? 'invalid' : ''}`}
                placeholder="Choose a username"
                required
              />
              {errors.username && touched.username && (
                <div className="error-text">{errors.username}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <EmailIcon className="label-icon" />
                Gmail Address:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`form-input ${isFieldValid('email') ? 'valid' : ''} ${isFieldInvalid('email') ? 'invalid' : ''}`}
                placeholder="your.email@gmail.com"
                required
              />
              {errors.email && touched.email && (
                <div className="error-text">{errors.email}</div>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <LockIcon className="label-icon" />
                Password:
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input password-input ${isFieldValid('password') ? 'valid' : ''} ${isFieldInvalid('password') ? 'invalid' : ''}`}
                  placeholder="Create a password (min. 6 characters)"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={togglePasswordVisibility}
                  tabIndex={-1}
                >
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </button>
              </div>
              {errors.password && touched.password && (
                <div className="error-text">{errors.password}</div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="submit-button"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            <p>Already have an account?</p>
            <Link to="/login" className="auth-link">
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;