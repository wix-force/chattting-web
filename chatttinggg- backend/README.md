1) Create project folder and paste files as shown.
2) npm install
3) copy .env.example to .env and set values
4) run mongod and start server: npm run dev


Environment variables used:
- DATABASE_URL
- JWT_SECRET
- PORT (optional)


Socket.IO usage (frontend):
- connect with: const socket = io('http://localhost:4000', { auth: { token: 'JWT_TOKEN' } });
- join group: socket.emit('join_group', { groupId });
- send message: socket.emit('send_message', { from: senderId, to: receiverIdOrGroupId, isGroup: false/true, content, type });
- listen: socket.on('receive_message', (payload) => { ... });


Notes & improvements (next steps):
- Add pagination for messages
- Use GridFS or cloud storage for large files
- Improve validation and error handling
- Add typing indicator, read receipts
- Add push notifications