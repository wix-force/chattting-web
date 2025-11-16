import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import ChatFull from './pages/ChatFull';
import Register from './pages/Register';
import { AuthContext } from './context/AuthContext';


export default function App() {
    const { user, loading } = useContext(AuthContext);


    if (loading) return <div className="p-10">Loading...</div>;


    return (
        <BrowserRouter>
            <Routes>
                {!user ? (
                    <>
                        <Route path="/" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="*" element={<Login />} />
                    </>
                ) : (
                    <>
                        <Route path="/" element={<ChatFull />} />
                        <Route path="*" element={<ChatFull />} />
                    </>
                )}
            </Routes>
        </BrowserRouter>
    );
}