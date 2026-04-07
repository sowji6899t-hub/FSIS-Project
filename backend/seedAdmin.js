import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fsis';
    await mongoose.connect(mongoUri);
    console.log('Connected to Database. Checking for admin...');

    const email = process.argv[2] || 'lakshmitamiri08@gmail.com';
    const password = process.argv[3] || 'admin123';

    let adminUser = await User.findOne({ email });

    if (adminUser) {
      console.log(`User ${email} found! Upgrading to Admin right now...`);
      adminUser.role = 'admin';
      
      // Update password just in case you forgot it
      const hashedPassword = await bcrypt.hash(password, 10);
      adminUser.password = hashedPassword;
      
      await adminUser.save();
      console.log(`✅ Success! Upgraded ${email} to Admin. Password reset to: ${password}`);
    } else {
      console.log(`User ${email} not found. Creating a fresh Admin account...`);
      const hashedPassword = await bcrypt.hash(password, 10);
      
      adminUser = new User({
        name: 'System Administrator',
        email,
        password: hashedPassword,
        role: 'admin',
        department: 'Board'
      });
      
      await adminUser.save();
      console.log(`✅ Success! Created new Admin: ${email} | Password: ${password}`);
    }

    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding admin user:', err);
    mongoose.connection.close();
  }
};

seedAdmin();
