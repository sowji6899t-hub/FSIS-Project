import express from 'express';
import { verifyToken, hasRole } from '../middleware/auth.js';
import {
  getCourses, addCourse, updateCourse, deleteCourse,
  getDepartments, addDepartment, updateDepartment, deleteDepartment,
  getSubjects, addSubject, updateSubject, deleteSubject
} from '../controllers/academicController.js';

const router = express.Router();

// Public GET routes (any logged-in user can fetch these)
router.use(verifyToken);

// COURSES
router.get('/courses', getCourses);
router.post('/courses', hasRole(['admin']), addCourse);
router.put('/courses/:id', hasRole(['admin']), updateCourse);
router.delete('/courses/:id', hasRole(['admin']), deleteCourse);

// DEPARTMENTS
router.get('/departments', getDepartments);
router.post('/departments', hasRole(['admin']), addDepartment);
router.put('/departments/:id', hasRole(['admin']), updateDepartment);
router.delete('/departments/:id', hasRole(['admin']), deleteDepartment);

// SUBJECTS
router.get('/subjects', getSubjects);
router.post('/subjects', hasRole(['admin']), addSubject);
router.put('/subjects/:id', hasRole(['admin']), updateSubject);
router.delete('/subjects/:id', hasRole(['admin']), deleteSubject);

export default router;
