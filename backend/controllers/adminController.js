import User from '../models/User.js';
import Course from '../models/Course.js';
import Department from '../models/Department.js';
import crypto from 'crypto';
import { sendEmail } from '../utils/sendEmail.js';
import Notification from '../models/Notification.js';

export const getUsers = async (req, res) => {
  try {
    const role = req.query.role;
    const users = await User.find(role ? { role } : {}).select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalFaculty = await User.countDocuments({ role: 'faculty' });
    const totalCourses = await Course.countDocuments();
    const totalDepartments = await Department.countDocuments();

    res.status(200).json({
      totalStudents,
      totalFaculty,
      totalCourses,
      totalDepartments,
      recentActivities: [
        { id: 1, text: "New faculty member added.", time: "2 hours ago" },
        { id: 2, text: "Assignment deadline updated.", time: "5 hours ago" },
        { id: 3, text: "New students enrolled.", time: "1 day ago" }
      ]
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addFaculty = async (req, res) => {
  try {
    const {
      name, email, department, mobile, gender,
      designation, employeeId, address, qualification,
      experience, dob
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    // Generate secure token
    const token = crypto.randomBytes(32).toString('hex');
    const expiry = Date.now() + 24 * 60 * 60 * 1000; // 24 hours from now

    // Save user without password, with activation token
    const newUser = new User({
      name,
      email,
      role: 'faculty',
      department,
      mobile,
      gender,
      designation,
      employeeId,
      address,
      qualification,
      experience,
      dob,
      activationToken: token,
      activationTokenExpiry: expiry
    });
    await newUser.save();

    // Send Email
    const setupUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/setup-account?token=${token}&email=${encodeURIComponent(email)}`;
    await sendEmail({
      email: newUser.email,
      subject: 'Account Creation - FSIS',
      html: `
        <h2>Welcome to FSIS!</h2>
        <p>Hello ${name}, an admin has created a faculty account for you.</p>
        <p>Please click the link below to set up your password and activate your account:</p>
        <a href="${setupUrl}" target="_blank">Create Account Password</a>
        <br/><br/>
        <p><i>If clicking the link does not work, please <strong>copy and paste</strong> the following URL directly into your browser's address bar:</i></p>
        <p style="background: #f4f4f4; padding: 10px; word-break: break-all;">${setupUrl}</p>
        <p>This link is valid for 24 hours.</p>
      `
    });

    res.status(201).json({ message: 'Faculty added successfully. Setup email sent.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createNotification = async (req, res) => {
  try {
    const { title, content, type, targetAudience, course, department, targetType, facultyName, facultyId } = req.body;
    
    const notification = new Notification({
      title,
      content,
      type,
      targetAudience,
      course,
      department,
      targetType,
      facultyName,
      facultyId,
      author: req.user ? req.user.id : null
    });
    
    await notification.save();
    res.status(201).json({ message: 'Notification created successfully', notification });
  } catch (err) {
    console.error("Error creating notification:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({})
      .sort({ createdAt: -1 });
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateNotification = async (req, res) => {
  try {
    const updated = await Notification.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json({ message: 'Notification updated successfully', notification: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteNotification = async (req, res) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Notification deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPublicNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ targetAudience: 'all' })
      .sort({ createdAt: -1 })
      .limit(5);
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
