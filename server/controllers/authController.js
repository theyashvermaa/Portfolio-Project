const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// @desc    Admin Login
// @route   POST /api/auth/login
// @access  Public
const loginAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both username and password'
      });
    }

    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'yash_verma_admin_2026';

    const isValidUser = username === adminUsername;
    const isValidPass = password === adminPassword;

    if (!isValidUser || !isValidPass) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin credentials'
      });
    }

    const jwtSecret = process.env.JWT_SECRET || 'yash_verma_portfolio_jwt_secret_key_2026';
    const token = jwt.sign(
      { username: adminUsername, role: 'admin' },
      jwtSecret,
      { expiresIn: '7d' }
    );

    return res.json({
      success: true,
      message: 'Admin authentication successful',
      token,
      admin: {
        username: adminUsername,
        role: 'admin'
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify Admin Token
// @route   GET /api/auth/verify
// @access  Private (Admin)
const verifyAdminToken = async (req, res) => {
  return res.json({
    success: true,
    admin: req.admin
  });
};

module.exports = {
  loginAdmin,
  verifyAdminToken
};
