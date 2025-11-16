import React, { useState } from 'react';
export default function MessageInput({ onSend, onFile }) {
    const [text, setText] = useState('');
    return (
        <div className="p-3 bg-white border-t flex items-center gap-2">
            <input type="file" className="hidden" id="fileInput" onChange={(e) => onFile && onFile(e.target.files[0])} />
            <label htmlFor="fileInput" className="p-2 rounded border cursor-pointer">📎</label>
            <input value={text} onChange={(e) => setText(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder="Type a message..." />
            <button onClick={() => { if (text.trim()) { onSend(text); setText(''); } }} className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
        </div>
    );
}