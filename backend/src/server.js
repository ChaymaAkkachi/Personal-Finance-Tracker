const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes'); // NEW
const categoryRoutes = require('./routes/categoryRoutes'); // with the other requires
const tagRoutes = require('./routes/tagRoutes'); // with the other requires
const transactionRoutes = require('./routes/transactionRoutes'); // with the other requires
const budgetRoutes = require('./routes/budgetRoutes'); // with the other requires



// Load the variables of .env into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the React app (port 5173) to call this API
// Allowed front-end addresses, separated by commas
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());
  console.log('Allowed origins:', allowedOrigins);

app.use(cors({ origin: allowedOrigins }));
// Read JSON bodies and put them in req.body
app.use(express.json());

// All user routes start with /api/users
app.use('/api/users', userRoutes); // NEW
app.use('/api/categories', categoryRoutes);                // under the user routes
app.use('/api/tags', tagRoutes);   
app.use('/api/transactions', transactionRoutes);                 // under the tag routes
app.use('/api/budgets', budgetRoutes);                          // under the transaction routes
// Simple route to check that the server is running
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});
        // under the category routes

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