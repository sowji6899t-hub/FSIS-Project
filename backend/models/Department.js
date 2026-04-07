import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  course: { type: String, required: true, trim: true },
  department: { type: String, required: true, trim: true }
}, { timestamps: true });

export default mongoose.model('Department', departmentSchema);
