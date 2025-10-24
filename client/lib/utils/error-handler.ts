export interface UserFriendlyError {
  message: string;
  type: 'error' | 'warning' | 'info';
}

export class ErrorHandler {
  /**
   * Convert technical errors to user-friendly messages
   */
  static getErrorMessage(error: any): string {
    // If it's already a user-friendly error message
    if (typeof error === 'string') {
      return error;
    }

    // If it's an Error object
    if (error instanceof Error) {
      return this.parseErrorMessage(error.message);
    }

    // If it's an axios error
    if (error?.response?.data?.error) {
      return this.parseErrorMessage(error.response.data.error);
    }

    // If it's an axios error without specific message
    if (error?.response?.status) {
      return this.getStatusMessage(error.response.status);
    }

    // Default fallback
    return 'Something went wrong. Please try again.';
  }

  /**
   * Parse backend error messages into user-friendly ones
   */
  private static parseErrorMessage(message: string): string {
    const errorMap: Record<string, string> = {
      // Registration errors
      'User with this email or username already exists:': 'This email or username is already in use. Please choose different credentials.',
      'User with this email already exists': 'This email is already registered. Please use a different email or try logging in.',
      'User with this username already exists': 'This username is already taken. Please choose a different username.',
      'All fields are required': 'Please fill in all required fields.',
      
      // Login errors
      'Invalid credentials': 'Invalid email or password. Please check your credentials and try again.',
      'Invalid email or password': 'Invalid email or password. Please check your credentials and try again.',
      'Email and password are required': 'Please enter both email and password.',
      'User not found': 'No account found with this email. Please check your email or create a new account.',
      
      // Authentication errors
      'User not authenticated': 'Please log in to continue.',
      'Refresh token required': 'Your session has expired. Please log in again.',
      'Invalid or expired refresh token': 'Your session has expired. Please log in again.',
      'Invalid refresh token': 'Your session has expired. Please log in again.',
      
      // Network errors
      'Network Error': 'Unable to connect to the server. Please check your internet connection.',
      'Request failed with status code 500': 'Server error occurred. Please try again later.',
      'Request failed with status code 404': 'Service not found. Please try again later.',
    };

    // Check if we have a specific mapping for this error
    for (const [backendMessage, userMessage] of Object.entries(errorMap)) {
      if (message.includes(backendMessage)) {
        return userMessage;
      }
    }

    // If no specific mapping, return the original message if it's user-friendly
    if (message.length < 100 && !message.includes('Error:') && !message.includes('status')) {
      return message;
    }

    // Default fallback
    return 'Something went wrong. Please try again.';
  }

  /**
   * Convert HTTP status codes to user-friendly messages
   */
  private static getStatusMessage(status: number): string {
    const statusMessages: Record<number, string> = {
      400: 'Invalid request. Please check your input and try again.',
      401: 'Please log in to continue.',
      403: 'You do not have permission to perform this action.',
      404: 'The requested resource was not found.',
      409: 'User with this email or username already exists.',
      422: 'Invalid data provided. Please check your input.',
      429: 'Too many requests. Please wait a moment and try again.',
      500: 'Server error occurred. Please try again later.',
      502: 'Service temporarily unavailable. Please try again later.',
      503: 'Service is temporarily down for maintenance.',
    };

    return statusMessages[status] || 'An unexpected error occurred. Please try again.';
  }

  /**
   * Get error type for styling
   */
  static getErrorType(error: any): 'error' | 'warning' | 'info' {
    if (error?.response?.status === 409) {
      return 'error'; // Treat as error for generic message
    }
    
    if (error?.response?.status === 401 || error?.response?.status === 403) {
      return 'info'; // Authentication issues - informational
    }

    return 'error'; // Default to error
  }

  /**
   * Create a user-friendly error object
   */
  static createUserFriendlyError(error: any): UserFriendlyError {
    return {
      message: this.getErrorMessage(error),
      type: this.getErrorType(error),
    };
  }
}
