const Event = require('../models/Event');
const Club = require('../models/Club');
const User = require('../models/User');
const Registration = require('../models/Registration');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'Student' });
        const totalEvents = await Event.countDocuments();
        const totalClubs = await Club.countDocuments();
        const totalRegistrations = await Registration.countDocuments();

        // Additional stats for charts could be fetched here,
        // e.g. events grouped by club.

        res.json({
            totalStudents,
            totalEvents,
            totalClubs,
            totalRegistrations
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get coordinator statistics
// @route   GET /api/dashboard/coordinator-stats
// @access  Private/Coordinator
const getCoordinatorStats = async (req, res) => {
    try {
        const myClubs = await Club.find({ coordinator: req.user._id }).select('_id');
        const clubIds = myClubs.map(c => c._id);

        const myEvents = await Event.find({ club_id: { $in: clubIds } });
        const eventIds = myEvents.map(e => e._id);

        const totalEvents = myEvents.length;
        const totalRegistrations = await Registration.countDocuments({ event_id: { $in: eventIds } });
        const attended = await Registration.countDocuments({ event_id: { $in: eventIds }, attendance: true });

        res.json({
            totalEvents,
            totalRegistrations,
            attendanceRate: totalRegistrations > 0 ? (attended / totalRegistrations) * 100 : 0
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get student statistics
// @route   GET /api/dashboard/student-stats
// @access  Private/Student
const getStudentStats = async (req, res) => {
    try {
        const registrations = await Registration.find({ student_id: req.user._id });
        const attendedEventsCount = registrations.filter(r => r.attendance).length;

        res.json({
            registeredEvents: registrations.length,
            attendedEvents: attendedEventsCount,
            certificatesEarned: attendedEventsCount // Assuming 1 certificate per attended event
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAdminStats, getCoordinatorStats, getStudentStats };
