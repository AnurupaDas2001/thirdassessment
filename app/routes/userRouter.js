// routes/userRoutes.js
const express = require('express');
const userController = require('../controller/userController');
// admin-only routes
const { adminAuth } = require('../middlewares/authMiddleware');

const router = express.Router();

// List all users (admin only)
router.get('/users', adminAuth,userController.listUsers);

// Delete a user (admin only)
router.get('/users/delete/:id', adminAuth, userController.deleteUser);

module.exports = router;
