const express = require('express');
const router = express.Router();

// Import the controller functions
const { getAllUsers, deleteUser } = require('../controllers/adminController');

// ✅ CORRECTION: Import 'protect' and 'admin' from the single middleware file
const { protect, admin } = require('../middleware/authMiddleware');

// --- Define Admin Routes ---

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
// ✅ CORRECTION: Pass middleware as separate arguments
router.get('/users', protect, admin, getAllUsers);

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
router.delete('/users/:id', protect, admin, deleteUser);

module.exports = router;