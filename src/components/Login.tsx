// src/components/Login.tsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { validationUtils } from '../utils/validation';
import { authUtils } from '../utils/auth';

// Material-UI Icons
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import type { LoginCredentials, ValidationErrors } from '../types';

const Login: React.FC = () => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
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
    const formErrors = validationUtils.validateLoginForm(credentials);
    setErrors(formErrors);
    
    // Mark all fields as touched
    setTouched({
      email: true,
      password: true,
    });

    if (Object.keys(formErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const authData = await authAPI.login(credentials);
      
      // Store authentication data
      authUtils.setToken(authData.token);
      authUtils.setUser(authData.user);
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (err: any) {
      setErrors({ 
        email: 'Invalid email or password. Please try again.' 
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

    if (errors[name as keyof ValidationErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }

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

    const fieldErrors = validationUtils.validateLoginForm(credentials);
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
            Welcome Back
          </h2>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <EmailIcon className="label-icon" />
                Email:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`form-input ${isFieldValid('email') ? 'valid' : ''} ${isFieldInvalid('email') ? 'invalid' : ''}`}
                placeholder="Enter your email"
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
                  placeholder="Enter your password"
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

            <button type="submit" disabled={loading} className="submit-button">
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-footer">
            <p>Don't have an account?</p>
            <Link to="/register" className="auth-link">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;