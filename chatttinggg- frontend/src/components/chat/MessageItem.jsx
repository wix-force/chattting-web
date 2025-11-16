import React from 'react';
import dayjs from 'dayjs';


export default function MessageItem({ msg, me }) {
    const mine = msg.sender === me?._id || msg.from === me?._id;
    return (
        <div className={`flex my-2 ${mine ? 'justify-end' : 'justify-start'}`}>
            <div className={`${mine ? 'bg-blue-200 text-right' : 'bg-gray-200 text-left'} inline-block px-4 py-2 rounded-lg max-w-xs break-words`}>
                {msg.content || msg.text}
                {msg.fileUrl && (
                    <div className="mt-2">
                        <a href={msg.fileUrl} target="_blank" rel="noreferrer" className="underline text-sm">
                            Open file
                        </a>
                    </div>
                )}
                <div className="text-xs text-gray-400 mt-1">
                    {dayjs(msg.createdAt).format('HH:mm')}
                </div>
            </div>
        </div>

    );
}
// import React from 'react';
// import dayjs from 'dayjs';


// export default function MessageItem({ msg, me }) {
//     const mine = msg.sender === me?._id || msg.from === me?._id;
//     return (
//         <div className={`max-w-xl ${mine ? 'ml-auto text-right' : 'mr-auto text-left'} my-2`}>
//             <div className={`${mine ? 'bg-blue-200' : 'bg-gray-200'} inline-block px-4 py-2 rounded-lg`}>
//                 {msg.text}
//                 {msg.fileUrl && (
//                     <div className="mt-2">
//                         <a href={msg.fileUrl} target="_blank" rel="noreferrer" className="underline text-sm">Open file</a>
//                     </div>
//                 )}
//             </div>
//             <div className="text-xs text-gray-400 mt-1">{dayjs(msg.createdAt).format('HH:mm')}</div>
//         </div>
//     );
// }