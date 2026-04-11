import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Notification from './models/Notification.js';

dotenv.config();

async function check() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fsis');
    console.log("Connected to MongoDB");
    
    const notif = new Notification({
      title: "Test Script Notification",
      content: "This is a test notification from the check script.",
      type: "announcement",
      targetAudience: "all",
      course: "",
      department: "MCA"
    });
    
    await notif.save();
    console.log("Notification saved successfully:", notif._id);
    
  } catch (err) {
    console.error("Error saving notification:", err);
  } finally {
    process.exit();
  }
}

check();
