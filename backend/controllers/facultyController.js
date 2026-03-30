import Note from '../models/Note.js';
import Assignment from '../models/Assignment.js';
import Announcement from '../models/Announcement.js';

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

export const createAnnouncement = async (req, res) => {
  try {
    const ann = new Announcement({ ...req.body, author: req.user.id });
    await ann.save();
    res.status(201).json(ann);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getAnnouncements = async (req, res) => {
  try {
    const anns = await Announcement.find().populate('author', 'name role');
    res.status(200).json(anns);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
