const express = require('express');
const router = express.Router();
const { getEvents, createEvent, registerEvent, getRecommendedEvents, markAttendance } = require('../controllers/eventController');
const { protect, coordinator } = require('../middleware/authMiddleware');

router.route('/recommended').get(protect, getRecommendedEvents);

router.route('/')
    .get(getEvents)
    .post(protect, coordinator, createEvent);

router.post('/:id/register', protect, registerEvent);
router.post('/:id/attendance', protect, coordinator, markAttendance);

module.exports = router;
