/**
 * routes/userRoutes.js
 * User-related routes (public endpoints for register & login).
 * Consider adding protected routes that use authMiddleware.
 */

const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// Example of protected route (uncomment & create handler later)
// const auth = require('../middlewares/authMiddleware');
// router.get('/profile', auth, profileHandler);

module.exports = router;