/**
 * config/db.js
 * Responsible for connecting to MongoDB using the MONGODB_URI env var.
 * Exits the process on unrecoverable connection errors.
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI is not set in environment');

    // Mongoose v6+ has sane defaults, extra options are not required.
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;