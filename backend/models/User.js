import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Optional during admin creation
  role: { type: String, enum: ['admin', 'faculty', 'student'], required: true },
  department: { type: String }, // For faculty and students
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  mobile: { type: String },
  designation: { type: String, enum: ['Professor', 'Assistant Professor', 'Lecturer', 'Other'] },
  employeeId: { type: String },
  studentId: { type: String },
  course: { type: String },
  year: { type: String },
  address: { type: String },
  qualification: { type: String },
  experience: { type: Number },
  dob: { type: Date },
  activationToken: { type: String },
  activationTokenExpiry: { type: Date },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
