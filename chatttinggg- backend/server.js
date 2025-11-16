const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const path = require('path');
const { Server } = require('socket.io');
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
const { verifyTokenSocket } = require('./middleware/auth');


require('dotenv').config();


const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: '*' }
});


// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);


// Simple health check
app.get('/', (req, res) => res.send('Chat backend running'));


// Socket.IO connection
io.use(async (socket, next) => {
    try {
        await verifyTokenSocket(socket);
        next();
    } catch (err) {
        next(new Error('Auth error'));
    }
});


io.on('connection', (socket) => {
    const userId = socket.userId; // set in middleware
    console.log('user connected', userId);


    // join rooms for the user (for direct messages)
    socket.join(userId);


    // When sending a message (both 1:1 and group)
    socket.on('send_message', (payload) => {
        // payload: { from, to, isGroup, content, type, fileUrl }
        const room = payload.isGroup ? `group:${payload.to}` : payload.to; // group room naming


        // emit to receiver(s)
        if (payload.isGroup) {
            // group room
            io.to(room).emit('receive_message', payload);
        } else {
            // one-to-one: send to receiver's userId room and sender
            io.to(payload.to).emit('receive_message', payload);
            io.to(payload.from).emit('receive_message', payload);
        }


        // Optionally: persist message via HTTP endpoint (client should also call REST to persist)
    });


    // join group
    socket.on('join_group', ({ groupId }) => {
        socket.join(`group:${groupId}`);
    });


    socket.on('leave_group', ({ groupId }) => {
        socket.leave(`group:${groupId}`);
    });


    socket.on('disconnect', () => console.log('user disconnected', userId));
});


// Connect to DB then start
const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
    })
    .catch(err => console.error('Mongo connect error', err));


module.exports = { io };