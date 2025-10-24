import axiosInstance from '../api/axios';
import { ErrorHandler } from '../utils/error-handler';
import { resetRefreshAttempts } from '../utils/token-refresh';
import { toast } from 'sonner';
import type {
  LoginCredentials,
  RegisterCredentials,
  AuthResponse,
  RefreshTokenResponse,
  LogoutResponse,
  User,
} from '../types/auth.types';

export class AuthService {
  /**
   * Register a new user
   * POST /api/auth/register
   * Expected response: { message: string, user: User }
   */
  static async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    try {
      const { data } = await axiosInstance.post<AuthResponse>(
        '/api/auth/register',
        credentials
      );
      // Reset refresh attempts on successful registration
      resetRefreshAttempts();
      // Show success toast
      toast.success(data.message || 'Registration successful!');
      return data;
    } catch (error) {
      // Show error toast
      const errorMessage = ErrorHandler.getErrorMessage(error);
      const errorType = ErrorHandler.getErrorType(error);
      
      if (errorType === 'warning') {
        toast.warning(errorMessage);
      } else if (errorType === 'info') {
        toast.info(errorMessage);
      } else {
        toast.error(errorMessage);
      }
      
      throw new Error(errorMessage);
    }
  }

  /**
   * Login user
   * POST /api/auth/login
   * Expected response: { message: string, user: User }
   */
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const { data } = await axiosInstance.post<AuthResponse>(
        '/api/auth/login',
        credentials
      );
      // Reset refresh attempts on successful login
      resetRefreshAttempts();
      // Show success toast
      toast.success(data.message || 'Login successful!');
      return data;
    } catch (error) {
      // Show error toast
      const errorMessage = ErrorHandler.getErrorMessage(error);
      const errorType = ErrorHandler.getErrorType(error);
      
      if (errorType === 'warning') {
        toast.warning(errorMessage);
      } else if (errorType === 'info') {
        toast.info(errorMessage);
      } else {
        toast.error(errorMessage);
      }
      
      throw new Error(errorMessage);
    }
  }

  /**
   * Refresh access token
   * POST /api/auth/refresh
   * Expected response: { message: string }
   */
  static async refreshToken(): Promise<RefreshTokenResponse> {
    try {
      const { data } = await axiosInstance.post<RefreshTokenResponse>('/api/auth/refresh');
      return data;
    } catch (error) {
      // Don't show toast for refresh token errors as they're handled automatically
      throw new Error(ErrorHandler.getErrorMessage(error));
    }
  }

  /**
   * Logout user (protected route)
   * POST /api/auth/logout
   * Expected response: { message: string }
   */
  static async logout(): Promise<LogoutResponse> {
    try {
      const { data } = await axiosInstance.post<LogoutResponse>('/api/auth/logout');
      // Show success toast
      toast.success(data.message || 'Logout successful!');
      return data;
    } catch (error) {
      // Show error toast
      const errorMessage = ErrorHandler.getErrorMessage(error);
      const errorType = ErrorHandler.getErrorType(error);
      
      if (errorType === 'warning') {
        toast.warning(errorMessage);
      } else if (errorType === 'info') {
        toast.info(errorMessage);
      } else {
        toast.error(errorMessage);
      }
      
      throw new Error(errorMessage);
    }
  }

  /**
   * Get current user (protected route)
   * GET /api/auth/me
   * Expected response: { user: User }
   */
  static async getCurrentUser(): Promise<User> {
    try {
      const { data } = await axiosInstance.get<{ user: User }>('/api/auth/me');
      return data.user;
    } catch (error) {
      // Show error toast for authentication issues
      const errorMessage = ErrorHandler.getErrorMessage(error);
      const errorType = ErrorHandler.getErrorType(error);
      
      if (errorType === 'warning') {
        toast.warning(errorMessage);
      } else if (errorType === 'info') {
        toast.info(errorMessage);
      } else {
        toast.error(errorMessage);
      }
      
      throw new Error(errorMessage);
    }
  }
}

// Export individual methods for convenience
export const {
  register,
  login,
  refreshToken,
  logout,
  getCurrentUser,
} = AuthService;
