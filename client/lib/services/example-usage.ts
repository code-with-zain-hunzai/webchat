/**
 * Example usage of AuthService
 * This file demonstrates how to use the AuthService methods
 * You can delete this file once you understand the usage
 */

import { AuthService } from './auth.service';
import type { LoginCredentials, RegisterCredentials } from '../types/auth.types';

// Example usage in a component or utility function
export const exampleUsage = {
  /**
   * Example: Register a new user
   */
  async registerUser() {
    const credentials: RegisterCredentials = {
      email: 'user@example.com',
      username: 'johndoe',
      password: 'securepassword123',
    };

    try {
      const response = await AuthService.register(credentials);
      console.log('Registration successful:', response.message);
      console.log('User created:', response.user);
      
      // The response contains:
      // - message: "User registered successfully"
      // - user: { id, email, username }
      
      return response;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  },

  /**
   * Example: Login a user
   */
  async loginUser() {
    const credentials: LoginCredentials = {
      email: 'user@example.com',
      password: 'securepassword123',
    };

    try {
      const response = await AuthService.login(credentials);
      console.log('Login successful:', response.message);
      console.log('User:', response.user);
      
      // The response contains:
      // - message: "Login successful"
      // - user: { id, email, username }
      
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  /**
   * Example: Get current user
   */
  async getCurrentUser() {
    try {
      const user = await AuthService.getCurrentUser();
      console.log('Current user:', user);
      
      // Returns: { id, email, username, createdAt, updatedAt }
      
      return user;
    } catch (error) {
      console.error('Failed to get current user:', error);
      throw error;
    }
  },

  /**
   * Example: Refresh token
   */
  async refreshToken() {
    try {
      const response = await AuthService.refreshToken();
      console.log('Token refreshed:', response.message);
      
      // Returns: { message: "Token refreshed successfully" }
      
      return response;
    } catch (error) {
      console.error('Token refresh failed:', error);
      throw error;
    }
  },

  /**
   * Example: Logout user
   */
  async logoutUser() {
    try {
      const response = await AuthService.logout();
      console.log('Logout successful:', response.message);
      
      // Returns: { message: "Logout successful" }
      
      return response;
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  },
};

// Example: Using in a React component with error handling
export const exampleComponentUsage = `
// In a React component:
import { AuthService } from '@/lib/services/auth.service';
import { useState } from 'react';

export function LoginComponent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await AuthService.login(credentials);
      console.log('Login successful:', response);
      // Handle successful login (redirect, update state, etc.)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Your component JSX here
  );
}
`;

// Example: Backend routes that these services call:
export const backendRoutes = {
  register: 'POST /api/auth/register',
  login: 'POST /api/auth/login',
  refreshToken: 'POST /api/auth/refresh',
  logout: 'POST /api/auth/logout',
  getCurrentUser: 'GET /api/auth/me',
};

// Example: Expected request/response formats
export const apiFormats = {
  register: {
    request: {
      email: 'string',
      username: 'string',
      password: 'string',
    },
    response: {
      message: 'string',
      user: {
        id: 'number',
        email: 'string',
        username: 'string',
      },
    },
  },
  login: {
    request: {
      email: 'string',
      password: 'string',
    },
    response: {
      message: 'string',
      user: {
        id: 'number',
        email: 'string',
        username: 'string',
      },
    },
  },
  refreshToken: {
    request: 'No body (uses cookies)',
    response: {
      message: 'string',
    },
  },
  logout: {
    request: 'No body (uses cookies)',
    response: {
      message: 'string',
    },
  },
  getCurrentUser: {
    request: 'No body (uses cookies)',
    response: {
      user: {
        id: 'number',
        email: 'string',
        username: 'string',
        createdAt: 'string',
        updatedAt: 'string',
      },
    },
  },
};

