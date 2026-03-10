const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
    event_name: { type: String, required: true },
    description: { type: String, required: true },
    club_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    tags: [{ type: String }], // 'AI', 'Coding', 'Cultural'
    category: { type: String, enum: ['Technical', 'Cultural', 'Social Service', 'Sports', 'Business', 'Arts'], default: 'Technical' },
    resume_weightage: { type: Number, default: 0 },
    max_participants: { type: Number },
    status: { type: String, enum: ['Upcoming', 'Ongoing', 'Completed'], default: 'Upcoming' },
    created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);
module.exports = Event;
