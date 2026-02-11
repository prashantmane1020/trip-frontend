import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            // 🟢 Ensure this matches your backend endpoint
            const res = await axios.post('http://localhost:8081/api/auth/login', { email, password });
            
            // 🟢 Save user to local storage and redirect
            localStorage.setItem('user', JSON.stringify(res.data));
            navigate('/'); 
        } catch (err) {
            console.error(err);
            setError('Login Failed. Please use "prashant@gmail.com" or Sign Up.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FDFDFF]">
            <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 w-full max-w-md text-center">
                <h2 className="text-4xl font-black text-gray-900 mb-2">Welcome Back</h2>
                <p className="text-gray-400 font-medium mb-8">Sign in to continue planning</p>
                
                {error && <p className="text-red-500 bg-red-50 p-3 rounded-xl text-sm font-bold mb-6">{error}</p>}

                <form onSubmit={handleLogin} className="space-y-6 text-left">
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-4 bg-gray-50 rounded-2xl font-bold outline-none focus:ring-2 ring-purple-100" placeholder="hello@example.com" />
                    </div>
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-4 bg-gray-50 rounded-2xl font-bold outline-none focus:ring-2 ring-purple-100" placeholder="••••••••" />
                    </div>
                    <button type="submit" className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold shadow-xl hover:bg-purple-700 transition">Sign In</button>
                </form>
                
                <p className="mt-8 text-sm text-gray-400 font-bold">
                    Don't have an account? <span onClick={() => navigate('/signup')} className="text-purple-600 cursor-pointer hover:underline">Sign Up</span>
                </p>
            </div>
        </div>
    );
};

export default Login;