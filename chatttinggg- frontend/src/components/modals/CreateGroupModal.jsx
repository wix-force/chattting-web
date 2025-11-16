import React, { useState } from 'react';


export default function CreateGroupModal({ open, onClose, onCreate, users = [] }) {
    const [name, setName] = useState('');
    const [selected, setSelected] = useState([]);


    if (!open) return null;


    const toggle = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);


    const submit = () => {
        if (!name.trim()) return;
        onCreate({ name: name.trim(), members: selected });
        setName(''); setSelected([]); onClose();
    };


    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white p-4 rounded w-96">
                <h3 className="font-semibold mb-2">Create Group</h3>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Group name" className="border p-2 w-full mb-2" />
                <div className="max-h-40 overflow-y-auto border p-2 mb-2">
                    {users.map(u => (
                        <div key={u._id} className="flex items-center gap-2">
                            <input type="checkbox" checked={selected.includes(u._id)} onChange={() => toggle(u._id)} />
                            <div>{u.name}</div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-end gap-2">
                    <button onClick={onClose} className="px-3 py-1">Cancel</button>
                    <button onClick={submit} className="bg-blue-500 text-white px-3 py-1 rounded">Create</button>
                </div>
            </div>
        </div>
    );
}