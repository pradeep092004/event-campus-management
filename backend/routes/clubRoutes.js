const express = require('express');
const router = express.Router();
const { getClubs, createClub, getClubById } = require('../controllers/clubController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .get(getClubs)
    .post(protect, admin, createClub);

router.route('/:id').get(getClubById);

module.exports = router;
