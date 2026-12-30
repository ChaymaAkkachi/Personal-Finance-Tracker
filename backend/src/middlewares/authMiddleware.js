const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Only lets logged-in users pass
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // The header must look like: Bearer <token>
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const token = authHeader.split(' ')[1];

    // Check the signature and the expiry date
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Load the user, without the password
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// Only lets admins pass (use it after protect)
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  res.status(403).json({ message: 'Admins only' });
};

module.exports = { protect, adminOnly };