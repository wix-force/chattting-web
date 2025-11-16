const mongoose = require('mongoose');


const MessageSchema = new mongoose.Schema({
from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
to: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // if direct
group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' }, // if group
content: { type: String },
type: { type: String, enum: ['text', 'image', 'video', 'file'], default: 'text' },
fileUrl: { type: String },
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Message', MessageSchema);