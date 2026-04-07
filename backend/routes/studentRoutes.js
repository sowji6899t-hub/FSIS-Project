import express from 'express';
import { submitAssignment, getSubmissions, getAttendance, getNotifications } from '../controllers/studentController.js';
import { verifyToken, hasRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.post('/submissions', hasRole(['student']), submitAssignment);
router.get('/submissions', getSubmissions);
router.get('/attendance', getAttendance);
router.get('/notifications', getNotifications);

export default router;
