const mongoose = require('mongoose');

const registrationSchema = mongoose.Schema({
    student_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    attendance: { type: Boolean, default: false },
    role: { type: String, enum: ['Participant', 'Volunteer', 'Best Helper'], default: 'Participant' }
}, { timestamps: true });

const Registration = mongoose.model('Registration', registrationSchema);
module.exports = Registration;
