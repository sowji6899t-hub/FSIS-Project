import Note from '../models/Note.js';
import Assignment from '../models/Assignment.js';
import Announcement from '../models/Announcement.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';

export const uploadNote = async (req, res) => {
  try {
    const note = new Note({ ...req.body, faculty: req.user.id });
    await note.save();
    res.status(201).json(note);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().populate('faculty', 'name');
    res.status(200).json(notes);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const createAssignment = async (req, res) => {
  try {
    const assignment = new Assignment({ ...req.body, faculty: req.user.id });
    await assignment.save();
    res.status(201).json(assignment);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().populate('faculty', 'name');
    res.status(200).json(assignments);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateAssignment = async (req, res) => {
  try {
    const updated = await Assignment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Assignment not found' });
    res.status(200).json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteAssignment = async (req, res) => {
  try {
    await Assignment.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Assignment deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const createAnnouncement = async (req, res) => {
  try {
    // Create standard Announcement
    const { title, text, content, priority, department, year } = req.body;
    const titleToSave = title || 'Faculty Announcement';
    const contentToSave = content || text || req.body.msg;
    const finalPriority = priority || 'normal';

    const facultyUser = await User.findById(req.user.id);
    const ann = new Announcement({ title: titleToSave, content: contentToSave, author: req.user.id });
    await ann.save();

    // Broadcast to Notification system so targeted students see it
    const notif = new Notification({
      title: titleToSave + (finalPriority === 'urgent' ? ' [URGENT]' : ''),
      content: contentToSave,
      type: 'announcement',  // Maps to "Announcement" tab in StudentNotifications.jsx
      targetAudience: 'students', // Targeted at students
      targetType: 'all',     
      department: department || "", // Target specific department if provided
      year: year || "",             // Target specific year if provided
      course: "",             
      author: req.user.id
    });
    
    await notif.save();
    console.log("Targeted Notification broadcasted:", notif._id);

    res.status(201).json(ann);
  } catch (err) {
    console.error("Error creating announcement:", err);
    res.status(500).json({ message: err.message }); 
  }
};

export const getAnnouncements = async (req, res) => {
  try {
    const anns = await Announcement.find().populate('author', 'name role');
    res.status(200).json(anns);
  } catch (err) { res.status(500).json({ message: err.message }); }
};


export const getStudents = async (req, res) => {
  try {
    const query = { role: 'student' };
    if (req.query.department) query.department = req.query.department;
    
    // We only select fields standard to students for safety 
    const students = await User.find(query).select('name email studentId department gender');
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getNotifications = async (req, res) => {
  try {
    const faculty = await User.findById(req.user.id);
    const notifications = await Notification.find({
      targetAudience: { $in: ['all', 'faculty'] },
      $and: [
        {
          $or: [
            { department: { $exists: false } },
            { department: null },
            { department: "" },
            { department: faculty.department }
          ]
        },
        {
          $or: [
            { targetType: 'all' },
            { facultyId: faculty.employeeId },
            { facultyId: faculty._id ? faculty._id.toString() : null }, // Also check MongoDB ID just in case
            { facultyName: faculty.name }
          ]
        }
      ]
    }).sort({ createdAt: -1 });
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
