const superAdminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'superadmin') {
    next();
  } else {
    res.status(403).json({ msg: 'Access denied. Super admin privileges required.' });
  }
};

module.exports = superAdminMiddleware;