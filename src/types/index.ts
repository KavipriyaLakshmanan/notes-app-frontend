// src/types/index.ts
export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Note {
  _id: string;
  title: string;
  content: string;
  userId: string;
  embedding?: number[];
  createdAt: string;
  updatedAt: string;
  similarity?: number; // For search results
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}

export type SearchMode = 'keyword' | 'semantic';

export interface ValidationErrors {
  username?: string;
  email?: string;
  password?: string;
}