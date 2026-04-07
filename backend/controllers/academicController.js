import Course from '../models/Course.js';
import Department from '../models/Department.js';
import Subject from '../models/Subject.js';

// ==================== COURSES ====================
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ name: 1 });
    res.json(courses);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const addCourse = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Course name is required' });
    const exists = await Course.findOne({ name: name.trim() });
    if (exists) return res.status(400).json({ message: 'Course already exists' });
    const course = new Course({ name: name.trim() });
    await course.save();
    res.status(201).json(course);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateCourse = async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(
      req.params.id, { name: req.body.name }, { new: true }
    );
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// ==================== DEPARTMENTS ====================
export const getDepartments = async (req, res) => {
  try {
    const filter = req.query.course ? { course: req.query.course } : {};
    const depts = await Department.find(filter).sort({ course: 1, department: 1 });
    res.json(depts);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const addDepartment = async (req, res) => {
  try {
    const { course, department } = req.body;
    if (!course || !department) return res.status(400).json({ message: 'Course and department are required' });
    const dept = new Department({ course: course.trim(), department: department.trim() });
    await dept.save();
    res.status(201).json(dept);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateDepartment = async (req, res) => {
  try {
    const updated = await Department.findByIdAndUpdate(
      req.params.id, { $set: req.body }, { new: true }
    );
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteDepartment = async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: 'Department deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// ==================== SUBJECTS ====================
export const getSubjects = async (req, res) => {
  try {
    const filter = {};
    if (req.query.course) filter.course = req.query.course;
    if (req.query.department) filter.department = req.query.department;
    const subjects = await Subject.find(filter).sort({ subjectName: 1 });
    res.json(subjects);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const addSubject = async (req, res) => {
  try {
    const { course, department, subjectName } = req.body;
    if (!course || !department || !subjectName) 
      return res.status(400).json({ message: 'All fields are required' });
    const subject = new Subject({ course: course.trim(), department: department.trim(), subjectName: subjectName.trim() });
    await subject.save();
    res.status(201).json(subject);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateSubject = async (req, res) => {
  try {
    const updated = await Subject.findByIdAndUpdate(
      req.params.id, { $set: req.body }, { new: true }
    );
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ message: 'Subject deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
