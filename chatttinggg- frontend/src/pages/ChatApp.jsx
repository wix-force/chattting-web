import { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";

const API_URL = "http://localhost:4000/api";
const socket = io("http://localhost:4000");

export default function ChatApp() {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [groups, setGroups] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    useEffect(() => {
        if (token) {
            axios
                .get(`${API_URL}/auth/me`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                .then((res) => setUser(res.data.user));

            axios
                .get(`${API_URL}/users`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                .then((res) => setUsers(res.data));

            axios
                .get(`${API_URL}/groups`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                .then((res) => setGroups(res.data));

            socket.emit("join", token);
        }
    }, [token]);

    const login = async (email, password) => {
        const res = await axios.post(`${API_URL}/auth/login`, { email, password });
        setToken(res.data.token);
    };

    const openChat = async (id, type) => {
        setSelectedChat({ id, type });
        const res = await axios.get(`${API_URL}/messages/${type}/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        setMessages(res.data);

        socket.emit("join_room", `${type}_${id}`);
    };

    const sendMessage = async () => {
        if (!text) return;

        await axios.post(
            `${API_URL}/messages`,
            {
                receiverId: selectedChat.id,
                type: selectedChat.type,
                text,
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        socket.emit("send_message", {
            room: `${selectedChat.type}_${selectedChat.id}`,
            text,
            sender: user._id,
        });

        setMessages((prev) => [...prev, { text, sender: user._id }]);
        setText("");
    };

    useEffect(() => {
        socket.on("receive_message", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });
    }, []);

    if (!token)
        return (
            <div className="p-10 max-w-sm mx-auto">
                <h2 className="text-xl font-bold mb-4">Login</h2>
                <button
                    onClick={() => login("test@gmail.com", "123456")}
                    className="p-2 bg-blue-500 text-white rounded"
                >
                    Quick Login
                </button>
            </div>
        );

    return (
        <div className="flex h-screen">
            <div className="w-1/4 border-r p-4 overflow-y-auto">
                <h2 className="font-bold mb-2">Users</h2>
                {users.map((u) => (
                    <div
                        key={u._id}
                        onClick={() => openChat(u._id, "user")}
                        className="p-2 border rounded mb-2 cursor-pointer hover:bg-gray-100"
                    >
                        {u.name}
                    </div>
                ))}

                <h2 className="font-bold mt-4 mb-2">Groups</h2>
                {groups.map((g) => (
                    <div
                        key={g._id}
                        onClick={() => openChat(g._id, "group")}
                        className="p-2 border rounded mb-2 cursor-pointer hover:bg-gray-100"
                    >
                        {g.name}
                    </div>
                ))}
            </div>

            <div className="flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto p-4">
                    {messages.map((m, i) => (
                        <div
                            key={i}
                            className={`p-2 my-2 max-w-xs rounded ${m.sender === user._id ? "bg-blue-200 ml-auto" : "bg-gray-200"
                                }`}
                        >
                            {m.text}
                        </div>
                    ))}
                </div>

                <div className="p-4 flex gap-2 border-t">
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type message..."
                        className="flex-1 border p-2 rounded"
                    />
                    <button
                        onClick={sendMessage}
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
