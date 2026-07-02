import { Router } from 'express';
import { register, login, updateProfile, getSellers, verifySeller } from '../controllers/authController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

// Define the paths
router.post('/register', register);
router.post('/login', login);
router.put('/profile', protect, updateProfile);

// Admin routes
router.get('/sellers', protect, restrictTo('admin'), getSellers);
router.put('/sellers/:id/verify', protect, restrictTo('admin'), verifySeller);

export default router;
