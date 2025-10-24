import axios, { AxiosError, AxiosResponse } from 'axios';
import type { ErrorResponse } from '../types/auth.types';

/**
 * Base API service class with common error handling
 */
export class ApiService {
  /**
   * Handle API errors consistently
   */
  protected static handleError(error: AxiosError<ErrorResponse>): never {
    if (error.response) {
      // Server responded with error status
      const errorMessage = error.response.data?.error || 'An error occurred';
      throw new Error(errorMessage);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Network error - please check your connection');
    } else {
      // Something else happened
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }

  /**
   * Make a safe API call with error handling
   */
  protected static async safeApiCall<T>(
    apiCall: () => Promise<AxiosResponse<T>>
  ): Promise<T> {
    try {
      const response = await apiCall();
      return response.data;
    } catch (error) {
      this.handleError(error as AxiosError<ErrorResponse>);
    }
  }
}
