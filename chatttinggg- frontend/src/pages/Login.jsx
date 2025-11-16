import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';


export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();


    const submit = async () => {
        await login(email, password);
        navigate('/');
    };


    return (
        <div className="p-10 max-w-sm mx-auto">
            <h2 className="text-xl font-bold mb-4">Login</h2>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="border p-2 w-full mb-2" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="border p-2 w-full mb-2" />
            <button onClick={submit} className="bg-blue-500 text-white p-2 rounded w-full">Login</button>
            <div className="mt-3 text-sm">Don't have an account? <Link to="/register">Register</Link></div>
        </div>
    );
}