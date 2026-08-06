const express = require('express');
const router = express.Router();
const { createContact, getContacts, deleteContact } = require('../controllers/contactController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { contactLimiter } = require('../middleware/rateLimiter');

router.post('/', contactLimiter, createContact);
router.get('/', protectAdmin, getContacts);
router.delete('/:id', protectAdmin, deleteContact);

module.exports = router;
