import express from 'express';
import { getUsers, deleteUser } from '../controllers/adminController.js';
import { verifyToken, hasRole } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken, hasRole(['admin']));

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

export default router;
