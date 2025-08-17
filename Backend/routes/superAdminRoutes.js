const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser, updateUserRole } = require('../controllers/superadmincontroller');
const authMiddleware = require('../middleware/authMiddleware');
const superAdminMiddleware = require('../middleware/superAdminMiddleware');

router.get('/users', [authMiddleware, superAdminMiddleware], getAllUsers);
router.delete('/users/:id', [authMiddleware, superAdminMiddleware], deleteUser);
router.put('/users/:id/role', [authMiddleware, superAdminMiddleware], updateUserRole);


module.exports = router;