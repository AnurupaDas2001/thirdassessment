const express = require('express');
// class-based export
const { userAuth } = require('../middlewares/authMiddleware');
const authController = require('../controller/authController');

const router = express.Router();

// Registration
router.get('/register', authController.registerPage);
router.post('/register', authController.register);

// Login
router.get('/login', authController.loginPage);
router.post('/login', authController.login);

// Logout
router.get('/logout', authController.logout);

// Dashboard (protected)
router.get('/dashboard', userAuth,authController.dashboard);

module.exports = router;
