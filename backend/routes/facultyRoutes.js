import express from 'express';
import { uploadNote, getNotes, createAssignment, getAssignments, updateAssignment, deleteAssignment, createAnnouncement, getAnnouncements, getStudents, getNotifications } from '../controllers/facultyController.js';
import { verifyToken, hasRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.post('/notes', hasRole(['faculty', 'admin']), uploadNote);
router.get('/notes', getNotes);

router.post('/assignments', hasRole(['faculty', 'admin']), createAssignment);
router.get('/assignments', getAssignments);
router.put('/assignments/:id', hasRole(['faculty', 'admin']), updateAssignment);
router.delete('/assignments/:id', hasRole(['faculty', 'admin']), deleteAssignment);

router.post('/announcements', hasRole(['faculty', 'admin']), createAnnouncement);
router.get('/announcements', getAnnouncements);

router.get('/students', hasRole(['faculty', 'admin']), getStudents);
router.get('/notifications', getNotifications);

export default router;
