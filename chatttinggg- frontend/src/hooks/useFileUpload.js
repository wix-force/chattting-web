import { useState } from 'react';
import axios from '../api/axiosInstance';
export default function useFileUpload() {
    const [loading, setLoading] = useState(false);
    const upload = async (file, to, isGroup = false) => {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('to', to);
        fd.append('isGroup', isGroup);
        setLoading(true);
        const res = await axios.post('/chat/messages/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setLoading(false);
        return res.data;
    };
    return { upload, loading };
}