import Submission from '../models/Submission.js';
import Attendance from '../models/Attendance.js';
import User from '../models/User.js';

export const submitAssignment = async (req, res) => {
  try {
    const submission = new Submission({ ...req.body, student: req.user.id });
    await submission.save();
    res.status(201).json(submission);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getSubmissions = async (req, res) => {
  try {
    // If faculty, they might want to see all submissions. This function is for a specific student's view.
    const query = req.user.role === 'student' ? { student: req.user.id } : {};
    const submissions = await Submission.find(query).populate('assignment', 'title').populate('student', 'name');
    res.status(200).json(submissions);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getAttendance = async (req, res) => {
  try {
    const query = req.user.role === 'student' ? { student: req.user.id } : {};
    const attendance = await Attendance.find(query).populate('student', 'name');
    res.status(200).json(attendance);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

import Notification from '../models/Notification.js';

export const getNotifications = async (req, res) => {
  try {
    const student = await User.findById(req.user.id);
      const notifications = await Notification.find({
        targetAudience: { $in: ['all', 'students'] },
        $or: [
          // Match notifications where department/course is empty/missing
          { department: { $in: [null, "", undefined] } },
          { course: { $in: [null, "", undefined] } },
          // OR match notifications where department/course/year exactly matches student's
          { department: student?.department || "" },
          { year: student?.year || "" },
          { year: { $in: [null, "", undefined] } },
          { course: student?.course || "" },
          { course: student?.department || "" } // legacy fallback
        ]
      }).sort({ createdAt: -1 });
    
    res.status(200).json(notifications);
  } catch (err) { 
    res.status(500).json({ message: err.message }); 
  }
};
