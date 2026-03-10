const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { registerUser, authUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 login requests per windowMs
    message: { message: 'Too many login attempts, please try again after 15 minutes' }
});

router.post('/register', registerUser);
router.post('/login', loginLimiter, authUser);
router.get('/profile', protect, getUserProfile);

module.exports = router;
