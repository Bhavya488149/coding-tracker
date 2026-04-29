import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import {
  getProfile,
  updateProfile,
  getStats,
} from '../controllers/userController.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/stats', getStats);

export default router;
