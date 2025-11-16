const express = require('express');
const multer = require('multer');
const path = require('path');
const Message = require('../models/Message');
const Group = require('../models/Group');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');


const router = express.Router();


// configure multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });


// Create group
router.post('/groups', authMiddleware, async (req, res) => {
    try {
        const { name, members } = req.body; // members: array of userIds
        const group = new Group({ name, members: members || [], admin: req.user.id });
        group.members.push(req.user.id);
        await group.save();
        res.json(group);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});


// Add member to group
router.post('/groups/:id/add', authMiddleware, async (req, res) => {
    try {
        const group = await Group.findById(req.params.id);
        if (!group) return res.status(404).json({ message: 'Group not found' });
        const { userId } = req.body;
        if (!group.members.includes(userId)) group.members.push(userId);
        await group.save();
        res.json(group);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});


// Upload file and create message
router.post('/messages/upload', authMiddleware, upload.single('file'), async (req, res) => {
    try {
        const { to, isGroup, type, content } = req.body; // 'to' is userId or groupId
        const fileUrl = req.file ? `/uploads/${req.file.filename}` : null;


        const message = new Message({
            from: req.user.id,
            to: isGroup === 'true' ? null : to,
            group: isGroup === 'true' ? to : null,
            content: content || '',
            type: type || (req.file ? 'file' : 'text'),
            fileUrl
        });


        await message.save();
        res.json(message);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Send text message (persist)
router.post('/messages', authMiddleware, async (req, res) => {
    try {
        const { to, isGroup, content } = req.body;
        const message = new Message({
            from: req.user.id,
            to: isGroup ? null : to,
            group: isGroup ? to : null,
            content,
            type: 'text'
        });
        await message.save();
        res.json(message);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});


// Get messages for 1:1 conversation
router.get('/messages/direct/:otherId', authMiddleware, async (req, res) => {
    try {
        const myId = req.user.id;
        const otherId = req.params.otherId;
        const msgs = await Message.find({
            $or: [
                { from: myId, to: otherId },
                { from: otherId, to: myId }
            ]
        }).sort({ createdAt: 1 });
        res.json(msgs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});


// Get group messages
router.get('/messages/group/:groupId', authMiddleware, async (req, res) => {
    try {
        const msgs = await Message.find({ group: req.params.groupId }).sort({ createdAt: 1 });
        res.json(msgs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});


// List groups for user
router.get('/groups', authMiddleware, async (req, res) => {
    try {
        const groups = await Group.find({ members: req.user.id });
        res.json(groups);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});


module.exports = router;