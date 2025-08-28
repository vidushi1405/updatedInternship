const jwt = require('jsonwebtoken');
const User = require('../models/User');

// --- 1. Middleware to protect routes (checks for valid token) ---
const protect = async (req, res, next) => {
    let token;

    // Check for the token in the header
    if (req.header('x-auth-token')) {
        try {
            token = req.header('x-auth-token');
            
            // Verify the token is valid
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Get the user from the database using the ID in the token
            // This ensures we have the latest user info (like their role)
            req.user = await User.findById(decoded.user.id).select('-password');
            
            next(); // Move to the next piece of middleware
        } catch (error) {
            res.status(401).json({ msg: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ msg: 'Not authorized, no token' });
    }
};

// --- 2. Middleware to check for Admin role ---
const admin = (req, res, next) => {
    // This function runs *after* protect, so req.user is already available
    if (req.user && (req.user.role === 'admin' || req.user.role === 'superadmin')) {
        next(); // If user is an admin, proceed
    } else {
        res.status(403).json({ msg: 'Not authorized as an admin' }); // 403 Forbidden error
    }
};
// ✅ NEW: Checks for Super Admin role ONLY
const superAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'superadmin') {
        next();
    } else {
        res.status(403).json({ msg: 'Not authorized as a super admin' });
    }
};

// Export both functions so we can use them in our route files
module.exports = { protect, admin,superAdmin };