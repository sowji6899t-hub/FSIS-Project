import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Notification from './models/Notification.js';
import User from './models/User.js';

dotenv.config();

async function check() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fsis');
    console.log("Connected to MongoDB");
    
    const count = await Notification.countDocuments();
    console.log(`Total Notifications: ${count}`);
    
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(10);
    console.log("Recent Notifications:", JSON.stringify(notifications, null, 2));
    
    const students = await User.find({ role: 'student' }).limit(2);
    console.log("Sample Students:", JSON.stringify(students, null, 2));
    
  } catch (err) {
    console.error("Error:", err);
  } finally {
    process.exit();
  }
}

check();
