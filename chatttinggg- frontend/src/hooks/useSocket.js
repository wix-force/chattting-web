import { useEffect, useState } from "react";
import io from "socket.io-client";
export const useSocket = (token) => {
    const [socket, setSocket] = useState(null);
    useEffect(() => {
        if (!token) return;
        const s = io("http://localhost:4000", { auth: { token } });
        setSocket(s);
        return () => s.disconnect();
    }, [token]);
    return socket;
};