// server/routes/user.routes.js
const express = require('express');
const router = express.Router();

const {
  createUser,
  loginUser,
} = require('../controllers/user.controller');

// Register
router.post('/register', createUser);

// Login
router.post('/login', loginUser);

module.exports = router;

