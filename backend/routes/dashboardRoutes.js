const express = require('express');
const router = express.Router();
const { getAdminStats, getCoordinatorStats, getStudentStats } = require('../controllers/dashboardController');
const { protect, admin, coordinator } = require('../middleware/authMiddleware');

router.get('/stats', protect, admin, getAdminStats);
router.get('/coordinator-stats', protect, coordinator, getCoordinatorStats);
router.get('/student-stats', protect, getStudentStats);

module.exports = router;
