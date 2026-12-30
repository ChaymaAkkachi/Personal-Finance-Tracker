const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load the variables of .env into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the React app (port 5173) to call this API
app.use(cors({ origin: ['http://localhost:5173'] }));

// Read JSON bodies and put them in req.body
app.use(express.json());

// Simple route to check that the server is running
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});

// Connect to the database first, then start the server
async function startServer() {
  try {
    await connectDB(process.env.MONGODB_URI);

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Server failed to start:', err.message);
    process.exit(1);
  }
}

startServer();