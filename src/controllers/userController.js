/**
 * controllers/userController.js
 * - registerUser: validate input, prevent duplicates, store hashed password
 * - loginUser: validate credentials, return signed JWT and user info (no password)
 *
 * Requirements:
 * - env.JWT_SECRET must be set
 * - env.JWT_EXPIRES_IN optional (defaults to '1h')
 * - env.BCRYPT_SALT_ROUNDS optional (defaults to 10)
 */

const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const sendResponse = require('../utils/responseHandler');

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

/**
 * Generate a JWT for a user object (minimal payload).
 */
const generateToken = (user) => {
  const payload = { id: user._id, role: user.role };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

/**
 * POST /api/users/register
 * Body: { name, email, password }
 */
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation (consider using express-validator for more robust checks)
    if (!name || !email || !password) {
      return sendResponse(res, 400, 'Name, email, and password are required');
    }

    // Prevent duplicate email registrations
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return sendResponse(res, 409, 'Email already in use');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    const token = generateToken(newUser);

    // newUser.toJSON removes password (see model.toJSON)
    return sendResponse(res, 201, 'User registered successfully', {
      user: newUser,
      token,
    });
  } catch (error) {
    console.error('registerUser error:', error);
    next(error); // pass to central error handler
  }
};

/**
 * POST /api/users/login
 * Body: { email, password }
 */
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return sendResponse(res, 400, 'Email and password are required');
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return sendResponse(res, 404, 'User not found');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendResponse(res, 401, 'Invalid credentials');
    }

    const token = generateToken(user);

    // Return minimal user data + token
    return sendResponse(res, 200, 'Login successful', {
      user: user, // toJSON strips password
      token,
    });
  } catch (error) {
    console.error('loginUser error:', error);
    next(error);
  }
};

module.exports = { registerUser, loginUser };