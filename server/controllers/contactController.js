const Contact = require('../models/Contact');
const mongoose = require('mongoose');

// In-memory fallback storage if MongoDB is not active
const memoryContacts = [];

// @desc    Submit a new contact message
// @route   POST /api/contact
// @access  Public
const createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields (name, email, subject, message)'
      });
    }

    // Email regex validation
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    const ipAddress = req.ip || req.connection.remoteAddress || '';

    let contactDoc;

    if (mongoose.connection.readyState === 1) {
      contactDoc = await Contact.create({
        name,
        email,
        subject,
        message,
        ipAddress
      });
    } else {
      // Fallback in-memory store
      contactDoc = {
        _id: 'mem_' + Date.now(),
        name,
        email,
        subject,
        message,
        ipAddress,
        createdAt: new Date()
      };
      memoryContacts.push(contactDoc);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully. Yash will get back to you shortly.',
      data: {
        id: contactDoc._id,
        name: contactDoc.name,
        createdAt: contactDoc.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all contact messages (Admin Only)
// @route   GET /api/contact
// @access  Private (Admin)
const getContacts = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const contacts = await Contact.find().sort({ createdAt: -1 });
      return res.json({
        success: true,
        count: contacts.length,
        data: contacts
      });
    } else {
      return res.json({
        success: true,
        count: memoryContacts.length,
        data: memoryContacts
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a contact message (Admin Only)
// @route   DELETE /api/contact/:id
// @access  Private (Admin)
const deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const contact = await Contact.findById(id);
      if (!contact) {
        return res.status(404).json({ success: false, message: 'Message not found' });
      }
      await contact.deleteOne();
    } else {
      const idx = memoryContacts.findIndex(c => c._id === id);
      if (idx !== -1) memoryContacts.splice(idx, 1);
    }

    return res.json({ success: true, message: 'Contact message deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createContact,
  getContacts,
  deleteContact
};
