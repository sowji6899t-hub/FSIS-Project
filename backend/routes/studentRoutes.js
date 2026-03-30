import express from 'express';
import { submitAssignment, getSubmissions, getAttendance } from '../controllers/studentController.js';
import { verifyToken, hasRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.post('/submissions', hasRole(['student']), submitAssignment);
router.get('/submissions', getSubmissions);
router.get('/attendance', getAttendance);

export default router;
