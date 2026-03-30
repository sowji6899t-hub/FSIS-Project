import express from 'express';
import { uploadNote, getNotes, createAssignment, getAssignments, createAnnouncement, getAnnouncements } from '../controllers/facultyController.js';
import { verifyToken, hasRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.post('/notes', hasRole(['faculty', 'admin']), uploadNote);
router.get('/notes', getNotes);

router.post('/assignments', hasRole(['faculty', 'admin']), createAssignment);
router.get('/assignments', getAssignments);

router.post('/announcements', hasRole(['faculty', 'admin']), createAnnouncement);
router.get('/announcements', getAnnouncements);

export default router;
