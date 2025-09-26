/**
 * app.js — Express app entrypoint
 * - Loads environment variables
 * - Sets up global middleware (security, CORS, logging)
 * - Connects to MongoDB
 * - Mounts routes and a basic error handler
 */

require('dotenv').config(); // centralize env loading

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const PORT = require('./config/server');

const app = express();

// Security & parsing middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Connect to MongoDB (async)
connectDB();

// Routes
app.use('/api/users', userRoutes);

// Centralized error handler (simple)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});