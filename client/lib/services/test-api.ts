/**
 * API Test Utility
 * Use this file to test your API connectivity and verify routes are working
 * You can delete this file after testing
 */

import { AuthService } from './auth.service';
import axiosInstance from '../api/axios';

export const testApiConnectivity = {
  /**
   * Test if the backend server is reachable
   */
  async testServerConnection(): Promise<boolean> {
    try {
      const response = await axiosInstance.get('/health');
      console.log('✅ Server is reachable:', response.data);
      return true;
    } catch (error) {
      console.error('❌ Server connection failed:', error);
      return false;
    }
  },

  /**
   * Test all auth routes
   */
  async testAllAuthRoutes() {
    console.log('🧪 Testing Auth Routes...\n');

    // Test 1: Register endpoint
    console.log('1️⃣ Testing Register Route: POST /api/auth/register');
    try {
      const registerData = {
        email: 'test@example.com',
        username: 'testuser',
        password: 'testpassword123',
      };
      
      // Note: This will fail if user already exists, but that's expected
      await AuthService.register(registerData);
      console.log('✅ Register route is working');
    } catch (error: any) {
      if (error.message?.includes('already exists')) {
        console.log('✅ Register route is working (user already exists - expected)');
      } else {
        console.log('❌ Register route failed:', error.message);
      }
    }

    // Test 2: Login endpoint
    console.log('\n2️⃣ Testing Login Route: POST /api/auth/login');
    try {
      const loginData = {
        email: 'test@example.com',
        password: 'testpassword123',
      };
      
      await AuthService.login(loginData);
      console.log('✅ Login route is working');
    } catch (error: any) {
      if (error.message?.includes('Invalid credentials')) {
        console.log('✅ Login route is working (invalid credentials - expected)');
      } else {
        console.log('❌ Login route failed:', error.message);
      }
    }

    // Test 3: Get current user endpoint
    console.log('\n3️⃣ Testing Get Current User Route: GET /api/auth/me');
    try {
      await AuthService.getCurrentUser();
      console.log('✅ Get current user route is working');
    } catch (error: any) {
      if (error.message?.includes('not authenticated')) {
        console.log('✅ Get current user route is working (not authenticated - expected)');
      } else {
        console.log('❌ Get current user route failed:', error.message);
      }
    }

    // Test 4: Refresh token endpoint
    console.log('\n4️⃣ Testing Refresh Token Route: POST /api/auth/refresh');
    try {
      await AuthService.refreshToken();
      console.log('✅ Refresh token route is working');
    } catch (error: any) {
      if (error.message?.includes('Refresh token required')) {
        console.log('✅ Refresh token route is working (no token - expected)');
      } else {
        console.log('❌ Refresh token route failed:', error.message);
      }
    }

    // Test 5: Logout endpoint
    console.log('\n5️⃣ Testing Logout Route: POST /api/auth/logout');
    try {
      await AuthService.logout();
      console.log('✅ Logout route is working');
    } catch (error: any) {
      if (error.message?.includes('not authenticated')) {
        console.log('✅ Logout route is working (not authenticated - expected)');
      } else {
        console.log('❌ Logout route failed:', error.message);
      }
    }

    console.log('\n🎉 All route tests completed!');
  },

  /**
   * Test a complete authentication flow
   */
  async testCompleteAuthFlow() {
    console.log('🔄 Testing Complete Authentication Flow...\n');

    const testUser = {
      email: `test-${Date.now()}@example.com`,
      username: `testuser${Date.now()}`,
      password: 'testpassword123',
    };

    try {
      // Step 1: Register
      console.log('1️⃣ Registering new user...');
      const registerResponse = await AuthService.register(testUser);
      console.log('✅ Registration successful:', registerResponse.message);

      // Step 2: Get current user (should work after registration)
      console.log('\n2️⃣ Getting current user...');
      const currentUser = await AuthService.getCurrentUser();
      console.log('✅ Current user retrieved:', currentUser.username);

      // Step 3: Logout
      console.log('\n3️⃣ Logging out...');
      const logoutResponse = await AuthService.logout();
      console.log('✅ Logout successful:', logoutResponse.message);

      console.log('\n🎉 Complete authentication flow test successful!');
    } catch (error) {
      console.error('❌ Authentication flow test failed:', error);
    }
  },
};

// Example usage in browser console or component:
export const runTests = async () => {
  console.log('🚀 Starting API Tests...\n');
  
  // Test server connection
  const isServerReachable = await testApiConnectivity.testServerConnection();
  if (!isServerReachable) {
    console.log('❌ Cannot proceed with tests - server is not reachable');
    return;
  }

  // Test all auth routes
  await testApiConnectivity.testAllAuthRoutes();
  
  // Uncomment to test complete flow (creates a new user)
  // await testApiConnectivity.testCompleteAuthFlow();
};

// Backend route mapping for reference
export const backendRouteMapping = {
  'POST /api/auth/register': 'Register new user',
  'POST /api/auth/login': 'Login user',
  'POST /api/auth/refresh': 'Refresh access token',
  'POST /api/auth/logout': 'Logout user (protected)',
  'GET /api/auth/me': 'Get current user (protected)',
};

// Frontend service mapping
export const frontendServiceMapping = {
  'AuthService.register()': 'Calls POST /api/auth/register',
  'AuthService.login()': 'Calls POST /api/auth/login',
  'AuthService.refreshToken()': 'Calls POST /api/auth/refresh',
  'AuthService.logout()': 'Calls POST /api/auth/logout',
  'AuthService.getCurrentUser()': 'Calls GET /api/auth/me',
};
