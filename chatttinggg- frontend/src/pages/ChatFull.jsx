// import React, { useEffect, useState, useContext } from 'react';
// import UserList from '../components/sidebar/UserList';
// import GroupList from '../components/sidebar/GroupList';
// import ChatWindow from '../components/chat/ChatWindow';
// import CreateGroupModal from '../components/modals/CreateGroupModal';
// import FileUpload from '../components/FileUpload';
// import { AuthContext } from '../context/AuthContext';
// import { useSocket } from '../hooks/useSocket';
// import { api } from '../api/axiosInstance';


// export default function ChatFull() {
//     const { user } = useContext(AuthContext);
//     const token = localStorage.getItem('token');
//     const socket = useSocket(token);


//     const [users, setUsers] = useState([]);
//     const [groups, setGroups] = useState([]);
//     const [selected, setSelected] = useState(null); // { type: 'user'|'group', target }
//     const [messages, setMessages] = useState([]);
//     const [text, setText] = useState('');
//     const [modalOpen, setModalOpen] = useState(false);
//     const [uploadFile, setUploadFile] = useState(null);


//     useEffect(() => { fetchLists(); }, []);
//     useEffect(() => { if (!socket) return; socket.on('receive_message', m => setMessages(prev => [...prev, m])); }, [socket]);


//     const fetchLists = async () => {
//         const u = await api.get('/auth/users');
//         const g = await api.get('/chat/groups');
//         setUsers(u.data); setGroups(g.data);
//     };


//     const openChat = async (item, type) => {
//         setSelected({ type, target: item });
//         if (type === 'user') {
//             const res = await api.get(`/chat/messages/direct/${item._id}`); setMessages(res.data);
//             socket?.emit('join_group', { groupId: `dm_${item._id}` });
//         } else {
//             const res = await api.get(`/chat/messages/group/${item._id}`); setMessages(res.data);
//             socket?.emit('join_group', { groupId: item._id });
//         }
//     };
//     const handleSend = async (txt) => {
//         if (!selected) return;
//         const payload = { to: selected.target._id, isGroup: selected.type === 'group', content: txt };
//         const res = await api.post('/chat/messages', payload);
//         socket?.emit('send_message', { ...res.data, from: user._id, to: payload.to, isGroup: payload.isGroup });
//         setMessages(prev => [...prev, res.data]);
//     };


//     const handleCreateGroup = async (data) => { await api.post('/chat/groups', data); fetchLists(); };


//     const handleFileChosen = (file) => { setUploadFile(file); };
//     const handleUploaded = (msg) => { socket?.emit('send_message', { ...msg, from: user._id }); setMessages(prev => [...prev, msg]); setUploadFile(null); };

//     console.log('messages: ', messages)

//     return (
//         <div className="flex h-screen">
//             <aside className="w-80 border-r flex flex-col">
//                 <div className="p-4 border-b">
//                     <div className="font-bold">Hello, {user?.name}</div>
//                 </div>
//                 <UserList users={users.filter(u => u._id !== user?._id)} onSelect={(u) => openChat(u, 'user')} />
//                 <GroupList groups={groups} onSelect={(g) => openChat(g, 'group')} onCreate={() => setModalOpen(true)} />
//             </aside>


//             <main className="flex-1 flex flex-col">
//                 {selected ? (
//                     <>
//                         <div className="p-4 border-b font-semibold">{selected.target.name || selected.target.email}</div>
//                         <ChatWindow messages={messages} me={user} onSend={handleSend} text={text} setText={setText} onFile={(f) => handleFileChosen(f)} />
//                     </>
//                 ) : (
//                     <div className="flex-1 flex items-center justify-center text-gray-400">Select a user or group to start chatting</div>
//                 )}


//                 {uploadFile && <FileUpload file={uploadFile} to={selected?.target?._id} isGroup={selected?.type === 'group'} onUploaded={handleUploaded} />}


//                 <CreateGroupModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreateGroup} users={users.filter(u => u._id !== user?._id)} />
//             </main>
//         </div>
//     );
// }

import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useSocket } from '../hooks/useSocket';
import { api } from '../api/axiosInstance';
import ChatWindow from '../components/chat/ChatWindow';
import UserList from '../components/sidebar/UserList';
import GroupList from '../components/sidebar/GroupList';
import CreateGroupModal from '../components/modals/CreateGroupModal';
import FileUpload from '../components/FileUpload';

export default function ChatFull() {
    const { user } = useContext(AuthContext);
    const token = localStorage.getItem('token');
    const socket = useSocket(token);

    const [users, setUsers] = useState([]);
    const [groups, setGroups] = useState([]);
    const [selected, setSelected] = useState(null); // { type: 'user'|'group', target }
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [uploadFile, setUploadFile] = useState(null);

    useEffect(() => {
        fetchLists();
    }, []);

    useEffect(() => {
        if (!socket) return;

        socket.on('receive_message', (m) => {
            // show only messages for current chat
            if (!selected) return;
            const roomId = selected.type === 'group' ? selected.target._id : `dm_${selected.target._id}`;
            if (m.room === roomId || (!m.room && selected.type === 'user')) {
                setMessages(prev => [...prev, m]);
            }
        });

        return () => socket.off('receive_message');
    }, [socket, selected]);

    const fetchLists = async () => {
        const u = await api.get('/auth/users');
        const g = await api.get('/chat/groups');
        setUsers(u.data);
        setGroups(g.data);
    };

    const openChat = async (item, type) => {
        setSelected({ type, target: item });
        const res = type === 'user'
            ? await api.get(`/chat/messages/direct/${item._id}`)
            : await api.get(`/chat/messages/group/${item._id}`);
        setMessages(res.data);

        const roomId = type === 'group' ? item._id : `dm_${item._id}`;
        socket?.emit('join_group', { groupId: roomId });
    };

    const handleSend = async (txt) => {
        if (!selected) return;
        const payload = {
            to: selected.target._id,
            isGroup: selected.type === 'group',
            content: txt
        };
        const res = await api.post('/chat/messages', payload);
        socket?.emit('send_message', { ...res.data, from: user._id });
        setMessages(prev => [...prev, res.data]);
    };

    const handleCreateGroup = async (data) => {
        await api.post('/chat/groups', data);
        fetchLists();
        setModalOpen(false);
    };

    const handleFileChosen = (file) => setUploadFile(file);
    const handleUploaded = (msg) => {
        socket?.emit('send_message', { ...msg, from: user._id });
        setMessages(prev => [...prev, msg]);
        setUploadFile(null);
    };

    return (
        <div className="flex h-screen">
            <aside className="w-80 border-r flex flex-col">
                <div className="p-4 border-b font-bold">Hello, {user?.name}</div>
                <UserList users={users.filter(u => u._id !== user?._id)} onSelect={u => openChat(u, 'user')} />
                <GroupList groups={groups} onSelect={g => openChat(g, 'group')} onCreate={() => setModalOpen(true)} />
            </aside>

            <main className="flex-1 flex flex-col">
                {selected ? (
                    <>
                        <div className="p-4 border-b font-semibold">{selected.target.name || selected.target.email}</div>
                        <ChatWindow
                            messages={messages}
                            me={user}
                            text={text}
                            setText={setText}
                            onSend={handleSend}
                            onFile={handleFileChosen}
                        />
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-400">
                        Select a user or group to start chatting
                    </div>
                )}

                {uploadFile && <FileUpload file={uploadFile} to={selected?.target?._id} isGroup={selected?.type === 'group'} onUploaded={handleUploaded} />}
                <CreateGroupModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreateGroup} users={users.filter(u => u._id !== user?._id)} />
            </main>
        </div>
    );
}
