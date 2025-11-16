// import React, { useEffect, useRef } from 'react';
// import MessageItem from './MessageItem';


// export default function ChatWindow({ messages = [], me, onSend, text, setText, onFile }) {
//     const ref = useRef();


//     useEffect(() => {
//         ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' });
//     }, [messages]);


//     const handleSend = () => {
//         if (!text.trim()) return;
//         onSend(text.trim());
//         setText('');
//     };


//     const handleFile = (e) => {
//         const file = e.target.files?.[0];
//         if (file) onFile(file);
//         e.target.value = null;
//     };


//     return (
//         <div className="flex-1 flex flex-col">
//             <div ref={ref} className="flex-1 overflow-y-auto p-4 bg-gray-50">
//                 {messages.map(m => <MessageItem key={m._id || m.tempId} msg={m} me={me} />)}
//             </div>


//             <div className="p-3 bg-white border-t flex items-center gap-2">
//                 <input type="file" id="file" onChange={handleFile} style={{ display: 'none' }} />
//                 <label htmlFor="file" className="p-2 rounded hover:bg-gray-100 cursor-pointer">📎</label>
//                 <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" className="flex-1 border rounded px-3 py-2" />
//                 <button onClick={handleSend} className="ml-2 bg-blue-500 text-white px-4 py-2 rounded">Send</button>
//             </div>
//         </div>
//     );
// }

import React, { useEffect, useRef } from 'react';
import MessageItem from './MessageItem';

export default function ChatWindow({ messages = [], me, onSend, text, setText, onFile }) {
    const ref = useRef();

    // auto scroll to bottom
    useEffect(() => {
        ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (!text.trim()) return;
        onSend(text.trim());
        setText('');
    };

    const handleFile = (e) => {
        const file = e.target.files?.[0];
        if (file) onFile(file);
        e.target.value = null;
    };

    return (
        <div className="flex-1 flex flex-col">
            <div ref={ref} className="flex-1 overflow-y-auto p-4 bg-gray-50">
                {messages.map(m => <MessageItem key={m._id || m.tempId} msg={m} me={me} />)}
            </div>

            <div className="p-3 bg-white border-t flex items-center gap-2">
                <input type="file" id="file" onChange={handleFile} style={{ display: 'none' }} />
                <label htmlFor="file" className="p-2 rounded hover:bg-gray-100 cursor-pointer">📎</label>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message"
                    className="flex-1 border rounded px-3 py-2"
                />
                <button onClick={handleSend} className="ml-2 bg-blue-500 text-white px-4 py-2 rounded">
                    Send
                </button>
            </div>
        </div>
    );
}
