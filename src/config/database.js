// Handles the connection between the server and MongoDB.
const mongoose = require('mongoose');

async function connectDatabase(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Add it to your .env file.');
  }

  await mongoose.connect(uri);
  console.log(`[db] Connected to MongoDB database "${mongoose.connection.name}"`);

  // Log if the database drops while the server is running.
  mongoose.connection.on('disconnected', () => {
    console.warn('[db] MongoDB connection lost');
  });
}

module.exports = connectDatabase;
