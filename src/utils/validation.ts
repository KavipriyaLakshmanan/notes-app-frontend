import type { LoginCredentials, RegisterCredentials, ValidationErrors } from "../types";

// src/utils/validation.ts
export const validationUtils = {
  // Gmail validation - must be a valid Gmail address
  isValidGmail: (email: string): boolean => {
    const gmailRegex = /^[a-zA-Z0-9.]+@gmail\.com$/;
    return gmailRegex.test(email);
  },

  // General email validation
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Username validation (3-20 characters, alphanumeric)
  isValidUsername: (username: string): boolean => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
  },

  // Password validation (min 6 characters)
  isValidPassword: (password: string): boolean => {
    return password.length >= 6;
  },

  // Validate registration form
  validateRegisterForm: (credentials: RegisterCredentials): ValidationErrors => {
    const errors: ValidationErrors = {};

    if (!credentials.username.trim()) {
      errors.username = 'Username is required';
    } else if (!validationUtils.isValidUsername(credentials.username)) {
      errors.username = 'Username must be 3-20 characters (letters, numbers, underscores only)';
    }

    if (!credentials.email.trim()) {
      errors.email = 'Email is required';
    } else if (!validationUtils.isValidEmail(credentials.email)) {
      errors.email = 'Please enter a valid email address';
    } else if (!validationUtils.isValidGmail(credentials.email)) {
      errors.email = 'Only Gmail addresses are allowed for registration';
    }

    if (!credentials.password) {
      errors.password = 'Password is required';
    } else if (!validationUtils.isValidPassword(credentials.password)) {
      errors.password = 'Password must be at least 6 characters long';
    }

    return errors;
  },

  // Validate login form
  validateLoginForm: (credentials: LoginCredentials): ValidationErrors => {
    const errors: ValidationErrors = {};

    if (!credentials.email.trim()) {
      errors.email = 'Email is required';
    } else if (!validationUtils.isValidEmail(credentials.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!credentials.password) {
      errors.password = 'Password is required';
    }

    return errors;
  }
};