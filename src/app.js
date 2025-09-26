const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const PORT = require('./config/server');

const app = express();

// Middleware
app.use(express.json());

// Connect to database
connectDB();

// Routes
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});