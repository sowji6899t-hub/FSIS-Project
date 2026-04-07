import express from 'express';
import { login, register, setupAccount } from '../controllers/authController.js';
import { getPublicNotifications } from '../controllers/adminController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/setup-account', setupAccount);
router.get('/public-notifications', getPublicNotifications);

export default router;
