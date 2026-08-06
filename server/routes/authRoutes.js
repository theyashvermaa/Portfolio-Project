const express = require('express');
const router = express.Router();
const { loginAdmin, verifyAdminToken } = require('../controllers/authController');
const { protectAdmin } = require('../middleware/authMiddleware');

router.post('/login', loginAdmin);
router.get('/verify', protectAdmin, verifyAdminToken);

module.exports = router;
