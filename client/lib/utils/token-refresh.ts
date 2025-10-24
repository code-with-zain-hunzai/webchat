import { useAuthStore } from '../store/auth.store';

// Flag to prevent multiple refresh attempts
let isRefreshing = false;
let refreshAttempts = 0;
const MAX_REFRESH_ATTEMPTS = 3;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
}> = [];

// Process the failed queue
const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  
  failedQueue = [];
};

// Clear auth state and redirect to login
const clearAuthAndRedirect = () => {
  const { clearUser } = useAuthStore.getState();
  clearUser();
  
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};

// Reset refresh attempts (call this on successful login)
export const resetRefreshAttempts = () => {
  refreshAttempts = 0;
  isRefreshing = false;
  failedQueue = [];
};

export const handleTokenRefresh = async (originalRequest: any, axiosInstance: any) => {
  // Check if we've exceeded max refresh attempts
  if (refreshAttempts >= MAX_REFRESH_ATTEMPTS) {
    console.error('Max refresh attempts exceeded, clearing auth state');
    clearAuthAndRedirect();
    return Promise.reject(new Error('Max refresh attempts exceeded'));
  }

  // If we're already refreshing, queue this request
  if (isRefreshing) {
    return new Promise((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    }).then(() => {
      return axiosInstance(originalRequest);
    }).catch((err) => {
      return Promise.reject(err);
    });
  }

  originalRequest._retry = true;
  isRefreshing = true;
  refreshAttempts++;

  try {
    // Try to refresh the token with a timeout
    const refreshPromise = axiosInstance.post('/api/auth/refresh');
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Refresh token timeout')), 10000); // 10 second timeout
    });
    
    await Promise.race([refreshPromise, timeoutPromise]);
    
    // Reset refresh attempts on success
    refreshAttempts = 0;
    processQueue(null);
    // Retry the original request
    return axiosInstance(originalRequest);
  } catch (refreshError) {
    console.error('Token refresh failed:', refreshError);
    processQueue(refreshError, null);
    
    // If we've reached max attempts, clear auth state
    if (refreshAttempts >= MAX_REFRESH_ATTEMPTS) {
      clearAuthAndRedirect();
    }
    
    return Promise.reject(refreshError);
  } finally {
    isRefreshing = false;
  }
};
