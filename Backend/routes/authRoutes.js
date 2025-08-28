const express = require('express');
const router = express.Router();

// Imports all required functions from the authController
const {
    register,
    login,
    checkUser,
    getUserProfile,
    updateUserProfile
} = require('../controllers/authController');

// ✅ FIXED: Destructure the 'protect' function from the middleware file
const { protect } = require('../middleware/authMiddleware');

// --- Public Routes (No login required) ---
router.post('/register', register);
router.post('/login', login);
router.get('/check/:email', checkUser);

// --- Protected Routes (Login required) ---
// ✅ FIXED: Use the 'protect' function directly as the middleware
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;