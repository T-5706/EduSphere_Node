import { Router } from 'express';
import { register, login, me, updateProfilePicture } from '../controllers/authController.js';
import upload from '../middleware/upload.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, me);
router.post('/profile-picture', protect, upload.single('profilePicture'), updateProfilePicture);

export default router;
