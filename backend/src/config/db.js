const mongoose = require('mongoose');

// Connect to MongoDB Atlas using the address we receive
async function connectDB(uri) {
  // Stop early if the address is missing from .env
  if (!uri) {
    throw new Error('MONGODB_URI is missing in .env');
  }

  // Wait until the connection is made
  await mongoose.connect(uri, {
    autoIndex: true // creates indexes, for example unique email
  });

  console.log('MongoDB connected');
}

module.exports = connectDB;