import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';


export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();


    const submit = async () => {
        await register({ name, email, password });
        navigate('/');
    };


    return (
        <div className="p-10 max-w-sm mx-auto">
            <h2 className="text-xl font-bold mb-4">Register</h2>
            <input className="border p-2 w-full mb-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input className="border p-2 w-full mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input className="border p-2 w-full mb-2" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button className="bg-green-500 text-white p-2 rounded w-full" onClick={submit}>Register</button>
            <div className="mt-3 text-sm">Already have account? <Link to="/">Login</Link></div>
        </div>
    );
}