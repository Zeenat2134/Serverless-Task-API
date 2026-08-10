// db.js
const mongoose = require('mongoose');

// Cache the connection outside the handler
let cachedDb = null;

const connectToDatabase = async () => {
  if (cachedDb) {
    console.log('=> Using cached database instance');
    return Promise.resolve(cachedDb);
  }

  console.log('=> Connecting to database');
  const db = await mongoose.connect(process.env.MONGODB_URI, {
    // Optimizations for serverless environments
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });
  
  cachedDb = db;
  return cachedDb;
};

module.exports = connectToDatabase;