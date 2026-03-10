const mongoose = require('mongoose');

const clubSchema = mongoose.Schema({
    club_name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    club_type: { type: String, required: true },
    coordinator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

const Club = mongoose.model('Club', clubSchema);
module.exports = Club;
