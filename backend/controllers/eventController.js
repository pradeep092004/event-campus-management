const Event = require('../models/Event');
const Registration = require('../models/Registration');
const User = require('../models/User');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
    try {
        const events = await Event.find({}).populate('club_id', 'club_name');
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Private/Coordinator
const createEvent = async (req, res) => {
    const { event_name, description, club_id, date, location, tags, category, resume_weightage, max_participants } = req.body;

    try {
        const event = await Event.create({
            event_name,
            description,
            club_id,
            date,
            location,
            tags,
            category,
            resume_weightage,
            max_participants,
            created_by: req.user._id
        });

        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Register for an event
// @route   POST /api/events/:id/register
// @access  Private
const registerEvent = async (req, res) => {
    try {
        const eventId = req.params.id;
        const studentId = req.user._id;

        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        const alreadyRegistered = await Registration.findOne({ event_id: eventId, student_id: studentId });
        if (alreadyRegistered) {
            return res.status(400).json({ message: 'Already registered' });
        }

        const registration = await Registration.create({
            student_id: studentId,
            event_id: eventId,
            status: 'Pending',
            role: req.body.role || 'Participant'
        });

        res.status(201).json(registration);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Recommended Events (AI Algorithm)
// @route   GET /api/events/recommended
// @access  Private/Student
const getRecommendedEvents = async (req, res) => {
    try {
        const student = await User.findById(req.user._id).populate('participated_events');
        const events = await Event.find({ status: 'Upcoming' });

        // Calculate score for each event and identify gaps
        const scoredEvents = events.map(event => {
            let score = 0;
            const missingSkills = [];

            // 1. Course Match (0.4)
            // Checks if student's course matches any of the event's tags (case-insensitive)
            if (student.course && event.tags.map(t => t.toLowerCase()).includes(student.course.toLowerCase())) {
                score += 0.4 * 100;
            }

            // 2. Interest & Skill Match (0.3)
            // Combines manual interests and skills extracted from resume
            let matchCount = 0;
            const combinedInterests = [...new Set([
                ...(student.interests || []),
                ...(student.skills || [])
            ])];

            if (combinedInterests.length > 0) {
                const eventTags = event.tags.map(t => t.toLowerCase());
                combinedInterests.forEach(item => {
                    if (eventTags.includes(item.toLowerCase())) matchCount++;
                });
                // Score based on percentage of matching tags/interests
                score += (0.3 * (matchCount / Math.max(combinedInterests.length, 1))) * 100;
            }

            // 3. Past Participation (0.2)
            // Checks if a student has attended events in this category previously
            let historyMatches = 0;
            if (student.participated_events && student.participated_events.length > 0) {
                student.participated_events.forEach(past_event => {
                    if (past_event.category === event.category) historyMatches++;
                });
                score += (0.2 * (historyMatches / student.participated_events.length)) * 100;
            }

            // 4. Resume Value / Importance (0.1)
            // Uses the event's own resume_weightage field
            score += 0.1 * (event.resume_weightage || 0);

            // Skill Gap analysis (not affecting score, identifying tags user doesn't have yet)
            const userSkills = student.skills.map(s => s.toLowerCase());
            event.tags.forEach(tag => {
                if (!userSkills.includes(tag.toLowerCase())) {
                    missingSkills.push(tag);
                }
            });

            return { event, score, missingSkills };
        });

        // Sort by score descending and return top 5
        scoredEvents.sort((a, b) => b.score - a.score);
        const top5 = scoredEvents.slice(0, 5).map(se => ({
            ...se.event._doc,
            recommendation_score: Math.round(se.score),
            missing_skills: se.missingSkills
        }));

        res.json(top5);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark attendance for a student at an event
// @route   POST /api/events/:id/attendance
// @access  Private/Coordinator
const markAttendance = async (req, res) => {
    try {
        const { student_id } = req.body;
        const eventId = req.params.id;

        const registration = await Registration.findOne({ event_id: eventId, student_id });

        if (!registration) {
            return res.status(404).json({ message: 'Registration not found' });
        }

        registration.attendance = true;
        await registration.save();

        // Add to user's participated events
        await User.findByIdAndUpdate(student_id, {
            $addToSet: { participated_events: eventId }
        });

        res.json({ message: 'Attendance marked successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getEvents, createEvent, registerEvent, getRecommendedEvents, markAttendance };
