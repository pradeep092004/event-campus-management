const mongoose = require('mongoose');

const notificationSchema = mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['Reminder', 'Certificate', 'System', 'Announcement'], default: 'System' },
    status: { type: String, enum: ['Unread', 'Read'], default: 'Unread' }
}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;
