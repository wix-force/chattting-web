import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useSocket } from "../hooks/useSocket";
import { getMessages, sendMessageApi } from "../api/chatApi";
export default function Chat() {
    const { user } = useContext(AuthContext);
    const socket = useSocket(localStorage.getItem("token"));
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const room = "global_room";


    useEffect(() => {
        if (!socket) return;
        socket.emit("join_room", room);
        socket.on("receive_message", (msg) => setMessages((prev) => [...prev, msg]));
    }, [socket]);


    const sendMessage = async () => {
        if (!text) return;
        const msg = { text, sender: user._id, room };
        await sendMessageApi({ text, type: "group", receiverId: room });
        socket.emit("send_message", msg);
        setMessages((prev) => [...prev, msg]);
        setText("");
    };


    return (
        <div className="flex flex-col h-screen p-4">
            <div className="flex-1 overflow-y-auto">
                {messages.map((m, i) => (
                    <div key={i} className={`p-2 my-1 rounded ${m.sender === user._id ? 'bg-blue-200 ml-auto' : 'bg-gray-200'}`}>{m.text}</div>
                ))}
            </div>
            <div className="flex gap-2 border-t p-2">
                <input className="border p-2 flex-1" value={text} onChange={(e) => setText(e.target.value)} />
                <button className="bg-blue-500 text-white px-4 rounded" onClick={sendMessage}>Send</button>
            </div>
        </div>
    );
}

