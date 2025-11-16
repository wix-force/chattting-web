import React from 'react';


export default function GroupList({ groups = [], onSelect, onCreate }) {
    return (
        <div className="p-4 border-t">
            <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">Groups</h3>
                <button onClick={onCreate} className="text-sm text-blue-600">Create</button>
            </div>
            <div className="space-y-2">
                {groups.map(g => (
                    <div key={g._id} onClick={() => onSelect(g)} className="p-2 rounded hover:bg-gray-100 cursor-pointer">
                        <div className="font-medium">{g.name}</div>
                        <div className="text-xs text-gray-500">{g.members?.length || 0} members</div>
                    </div>
                ))}
            </div>
        </div>
    );
}