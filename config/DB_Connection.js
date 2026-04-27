// DB_connect.js
const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB
    await mongoose.connect(process.env.MONGO_URL);
    console.log('✅ Connected to the database!');
    
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

// Optional: Handle graceful shutdown
const gracefulShutdown = () => {
  mongoose.connection.close(() => {
    console.log('🔒 Mongoose connection closed through app termination');
    process.exit(0);
  });
};

process.on('SIGINT', gracefulShutdown).on('SIGTERM', gracefulShutdown);

module.exports = connectDB;