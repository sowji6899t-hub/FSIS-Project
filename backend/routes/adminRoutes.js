import express from 'express';
import { getUsers, updateUser, deleteUser, addFaculty, getDashboardStats, createNotification, getNotifications, updateNotification, deleteNotification } from '../controllers/adminController.js';
import { verifyToken, hasRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken, hasRole(['admin']));

router.get('/users', getUsers);
router.get('/stats', getDashboardStats);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.post('/add-faculty', addFaculty);
router.post('/notifications', createNotification);
router.get('/notifications', getNotifications);
router.put('/notifications/:id', updateNotification);
router.delete('/notifications/:id', deleteNotification);

export default router;
