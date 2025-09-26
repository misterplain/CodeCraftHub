/**
 * middlewares/authMiddleware.js
 * Protect routes by verifying a Bearer JWT in the Authorization header.
 *
 * On success: attaches req.user = { id, role } (payload from token)
 */

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const header = req.header('Authorization') || '';
    // Accept formats: "Bearer <token>" or just "<token>"
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : header;

    if (!token) return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });

    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // payload: { id, role, iat, exp }
    next();
  } catch (error) {
    console.error('authMiddleware error:', error.message);
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

module.exports = authMiddleware;