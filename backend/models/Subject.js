import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  course: { type: String, required: true, trim: true },
  department: { type: String, required: true, trim: true },
  subjectName: { type: String, required: true, trim: true }
}, { timestamps: true });

export default mongoose.model('Subject', subjectSchema);
