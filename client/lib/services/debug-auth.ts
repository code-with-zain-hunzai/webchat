/**
 * Debug Authentication - Quick test utility
 * Use this to test your auth endpoints with different scenarios
 */

import { AuthService } from './auth.service';

export const debugAuth = {
  /**
   * Test registration with unique credentials
   */
  async testRegistrationWithUniqueUser() {
    const uniqueEmail = `test-${Date.now()}@example.com`;
    const uniqueUsername = `user${Date.now()}`;
    
    console.log('🧪 Testing registration with unique credentials...');
    console.log('Email:', uniqueEmail);
    console.log('Username:', uniqueUsername);
    
    try {
      const response = await AuthService.register({
        email: uniqueEmail,
        username: uniqueUsername,
        password: 'testpassword123'
      });
      
      console.log('✅ Registration successful!');
      console.log('Response:', response);
      return response;
    } catch (error) {
      console.error('❌ Registration failed:', error);
      throw error;
    }
  },

  /**
   * Test registration with existing credentials (should fail with 409)
   */
  async testRegistrationWithExistingUser() {
    console.log('🧪 Testing registration with existing credentials (should fail)...');
    
    try {
      const response = await AuthService.register({
        email: 'test@example.com', // This likely exists
        username: 'testuser',      // This likely exists
        password: 'testpassword123'
      });
      
      console.log('❌ Unexpected success - user should already exist');
      return response;
    } catch (error: any) {
      if (error.message?.includes('already exists')) {
        console.log('✅ Correctly failed with 409 - user already exists');
        console.log('Error message:', error.message);
      } else {
        console.error('❌ Unexpected error:', error.message);
      }
      return null;
    }
  },

  /**
   * Test login with existing credentials
   */
  async testLoginWithExistingUser() {
    console.log('🧪 Testing login with existing credentials...');
    
    try {
      const response = await AuthService.login({
        email: 'test@example.com', // Use the email that exists
        password: 'testpassword123' // Use the correct password
      });
      
      console.log('✅ Login successful!');
      console.log('Response:', response);
      return response;
    } catch (error: any) {
      if (error.message?.includes('Invalid credentials')) {
        console.log('❌ Login failed - invalid credentials');
      } else {
        console.error('❌ Login error:', error.message);
      }
      return null;
    }
  },

  /**
   * Run all tests
   */
  async runAllTests() {
    console.log('🚀 Running Authentication Debug Tests...\n');
    
    // Test 1: Try registering with existing user (should fail)
    await this.testRegistrationWithExistingUser();
    console.log('\n');
    
    // Test 2: Try logging in with existing user
    await this.testLoginWithExistingUser();
    console.log('\n');
    
    // Test 3: Try registering with new user (should succeed)
    await this.testRegistrationWithUniqueUser();
  }
};

// Quick test functions you can run in browser console:
export const quickTests = {
  // Test with unique user (should work)
  testNewUser: () => debugAuth.testRegistrationWithUniqueUser(),
  
  // Test with existing user (should fail with 409)
  testExistingUser: () => debugAuth.testRegistrationWithExistingUser(),
  
  // Test login
  testLogin: () => debugAuth.testLoginWithExistingUser(),
  
  // Run all tests
  runAll: () => debugAuth.runAllTests()
};

// Usage in browser console:
// import { quickTests } from '@/lib/services/debug-auth';
// quickTests.runAll();

