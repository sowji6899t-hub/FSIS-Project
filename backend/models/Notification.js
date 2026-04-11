import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['announcement', 'exam', 'holiday', 'alert', 'results', 'important', 'deadlines', 'faculty'],
    required: true
  },
  targetAudience: { 
    type: String, 
    enum: ['all', 'students', 'faculty'],
    required: true 
  },
  course: { type: String },
  department: { type: String },
  year: { type: String },
  targetType: { type: String, enum: ['all', 'single'], default: 'all' },
  facultyName: { type: String },
  facultyId: { type: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Notification', notificationSchema);
