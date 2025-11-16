import React from 'react';


export default function UserList({ users = [], onSelect }) {
    return (
        <div className="p-4">
            <h3 className="font-semibold mb-2">Users</h3>
            <div className="space-y-2">
                {users.map(u => (
                    <div key={u._id} onClick={() => onSelect(u)} className="flex items-center gap-3 p-2 rounded hover:bg-gray-100 cursor-pointer">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm">{u.name?.[0]?.toUpperCase()}</div>
                        <div>
                            <div className="font-medium">{u.name}</div>
                            <div className="text-xs text-gray-500">{u.email}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}