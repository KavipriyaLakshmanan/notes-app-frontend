// src/services/api.ts
import axios from 'axios';
import type { AuthResponse, LoginCredentials, Note, RegisterCredentials } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', credentials);
    return response.data;
  },
};

// Notes API
export const notesAPI = {
  getAll: async (): Promise<Note[]> => {
    const response = await api.get('/notes');
    return response.data;
  },

  getById: async (id: string): Promise<Note> => {
    const response = await api.get(`/notes/${id}`);
    return response.data;
  },

  create: async (note: Omit<Note, '_id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<Note> => {
    const response = await api.post('/notes', note);
    return response.data;
  },

  update: async (id: string, note: Partial<Note>): Promise<Note> => {
    const response = await api.put(`/notes/${id}`, note);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/notes/${id}`);
  },
};

// Search API
export const searchAPI = {
  search: async (query: string, mode: 'keyword' | 'semantic'): Promise<Note[]> => {
    const response = await api.get(`/search?query=${encodeURIComponent(query)}&mode=${mode}`);
    return response.data;
  },
};

export default api;