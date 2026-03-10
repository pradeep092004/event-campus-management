const Club = require('../models/Club');

// @desc    Get all clubs
// @route   GET /api/clubs
// @access  Public
const getClubs = async (req, res) => {
    try {
        const clubs = await Club.find({}).populate('coordinator', 'name email');
        res.json(clubs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new club
// @route   POST /api/clubs
// @access  Private/Admin
const createClub = async (req, res) => {
    const { club_name, description, club_type } = req.body;

    try {
        const clubExists = await Club.findOne({ club_name });

        if (clubExists) {
            return res.status(400).json({ message: 'Club already exists' });
        }

        const club = await Club.create({
            club_name,
            description,
            club_type,
            coordinator: req.user._id,
            members: [req.user._id]
        });

        res.status(201).json(club);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get club by ID
// @route   GET /api/clubs/:id
// @access  Public
const getClubById = async (req, res) => {
    try {
        const club = await Club.findById(req.params.id)
            .populate('coordinator', 'name email')
            .populate('members', 'name');

        if (club) {
            res.json(club);
        } else {
            res.status(404).json({ message: 'Club not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getClubs, createClub, getClubById };
