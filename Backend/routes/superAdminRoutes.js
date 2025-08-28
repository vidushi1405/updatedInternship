// const express = require('express');
// const router = express.Router();

// // ✅ FIXED: Changed the path to be relative, starting with '../'
// const { getAllUsers, deleteUser, updateUserRole } = require('../controllers/superadmincontroller');

// const { protect, superAdmin } = require('../middleware/authMiddleware');

// router.get('/users', protect, superAdmin, getAllUsers);
// router.delete('/users/:id', protect, superAdmin, deleteUser);
// router.put('/users/:id/role', protect, superAdmin, updateUserRole);

// module.exports = router;
// routes/superAdminRoutes.js


const express = require('express');
const router = express.Router();

// The path here must exactly match your controller filename
const { updateUserRole } = require('../controllers/superAdminController');

// This is the most important line for debugging
console.log('Is updateUserRole a function?', typeof updateUserRole);

router.put('/users/:id/role', updateUserRole);

module.exports = router;