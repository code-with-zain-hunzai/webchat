import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { AuthController } from '../controllers/auth.controller.js';

const router = Router();

// Register new user
router.post('/register', AuthController.register);

// Login user
router.post('/login', AuthController.login);

// Refresh access token
router.post('/refresh', AuthController.refreshToken);

// Logout user
router.post('/logout', authenticateToken, AuthController.logout);

// Get current user (protected route example)
router.get('/me', authenticateToken, AuthController.getCurrentUser);

export default router;

