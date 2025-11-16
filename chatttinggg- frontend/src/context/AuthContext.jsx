import React, { createContext, useState, useEffect } from "react";
import { loginApi, registerApi, meApi } from "../api/authApi";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchMe = async () => {
        try {
            const res = await meApi();
            setUser(res.data.user);
        } catch (err) {
            localStorage.removeItem("token");
        }
        setLoading(false);
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) fetchMe(); else setLoading(false);
    }, []);

    const login = async (email, password) => {
        const res = await loginApi({ email, password });
        localStorage.setItem("token", res.data.token);
        await fetchMe();
    };

    const register = async (data) => registerApi(data);
    const logout = () => { localStorage.removeItem("token"); setUser(null); };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}