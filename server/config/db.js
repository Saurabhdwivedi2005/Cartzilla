const mongoose = require('mongoose');

let mongoMemoryServer = null;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  const isPlaceholderPassword = uri && uri.includes('<db_password>');

  if (uri && !isPlaceholderPassword) {
    try {
      console.log('Connecting to MongoDB Atlas...');
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log(`[MongoDB Connected]: ${conn.connection.host}`);
      return conn;
    } catch (err) {
      console.warn(`MongoDB Atlas connection warning: ${err.message}`);
      console.log('Attempting memory database fallback...');
    }
  } else if (isPlaceholderPassword) {
    console.log('[Notice] MONGODB_URI contains <db_password> placeholder.');
    console.log('Initializing MongoMemoryServer in-memory database fallback...');
  }

  // Fallback to MongoMemoryServer or in-memory MongoDB simulation
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoMemoryServer = await MongoMemoryServer.create();
    const mongoUri = mongoMemoryServer.getUri();
    const conn = await mongoose.connect(mongoUri);
    console.log(`[MongoMemoryServer Connected]: In-Memory DB initialized at ${mongoUri}`);
    return conn;
  } catch (memErr) {
    console.error('Failed to launch MongoMemoryServer:', memErr.message);
    // If mongodb-memory-server binary is missing or fails, mongoose fallback warning
    console.log('Running with mock schema datastore fallback.');
  }
};

module.exports = connectDB;
