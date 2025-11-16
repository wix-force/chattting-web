import React from 'react';
import { api } from '../api/axiosInstance';


export default function FileUpload({ file, to, isGroup, onUploaded }) {
    const upload = async () => {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('to', to);
        fd.append('isGroup', isGroup ? 'true' : 'false');


        const res = await api.post('/chat/messages/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        onUploaded(res.data);
    };


    React.useEffect(() => { if (file) upload(); }, [file]);


    return null;
}