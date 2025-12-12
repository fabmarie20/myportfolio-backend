// server.js
// Main Express server for Portfolio backend

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path');

// Load env variables from .env
dotenv.config();

const contactRoutes = require('./server/routes/contact.routes');
const projectRoutes = require('./server/routes/project.routes');
const qualificationRoutes = require('./server/routes/qualification.routes');
const userRoutes = require('./server/routes/user.routes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/Portfolio';

// Middleware
app.use(cors());
app.use(express.json());

// Simple root route (for screenshot in assignment)
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Francesca Portfolio REST API.' });
});

// API routes
app.use('/api/contacts', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/qualifications', qualificationRoutes);
app.use('/api/users', userRoutes);

// Connect to MongoDB and start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`✅ Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error connecting to MongoDB:', err);
  });
