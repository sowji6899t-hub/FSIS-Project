import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Announcement from './models/Announcement.js';

dotenv.config();

async function check() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fsis');
    console.log("Connected to MongoDB");
    
    const count = await Announcement.countDocuments();
    console.log(`Total Announcements: ${count}`);
    
    const items = await Announcement.find().sort({ createdAt: -1 }).limit(10);
    console.log("Recent Announcements:", JSON.stringify(items, null, 2));
    
  } catch (err) {
    console.error("Error:", err);
  } finally {
    process.exit();
  }
}

check();
