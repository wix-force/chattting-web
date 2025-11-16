const jwt = require('jsonwebtoken');


function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: 'No token' });
    const token = header.split(' ')[1];
    try {
        const user = jwt.verify(token, process.env.JWT_SECRET);
        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid token' });
    }
}


// Socket verify: expects token in socket.handshake.auth.token
async function verifyTokenSocket(socket) {
    const token = socket.handshake.auth?.token;
    if (!token) throw new Error('No token');
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // attach userId to socket
    socket.userId = payload.id;
}


module.exports = { authMiddleware, verifyTokenSocket };