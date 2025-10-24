/**
 * Toast Demo - Test your toast notifications
 * Use this to test different toast types
 */

import { toast } from 'sonner';

export const toastDemo = {
  /**
   * Test all toast types
   */
  showAllToasts() {
    toast.success('Success! Your account has been created.');
    setTimeout(() => {
      toast.error('Error! Something went wrong.');
    }, 1000);
    setTimeout(() => {
      toast.warning('Warning! This email is already taken.');
    }, 2000);
    setTimeout(() => {
      toast.info('Info! Please check your email for verification.');
    }, 3000);
  },

  /**
   * Test authentication toasts
   */
  showAuthToasts() {
    toast.success('Login successful!');
    setTimeout(() => {
      toast.error('Invalid email or password. Please check your credentials and try again.');
    }, 1000);
    setTimeout(() => {
      toast.error('User with this email or username already exists.');
    }, 2000);
  },

  /**
   * Test network error toasts
   */
  showNetworkToasts() {
    toast.error('Unable to connect to the server. Please check your internet connection.');
    setTimeout(() => {
      toast.error('Server error occurred. Please try again later.');
    }, 1000);
  },
};

// Usage in browser console:
// import { toastDemo } from '@/lib/services/toast-demo';
// toastDemo.showAllToasts();
