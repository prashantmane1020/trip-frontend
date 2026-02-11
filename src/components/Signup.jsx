import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8081/api/auth/signup', formData);
            alert("Account Created! Please Login.");
            navigate('/login');
        } catch (err) {
            alert("Signup Failed. Email might be taken.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FDFDFF]">
            <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 w-full max-w-md text-center">
                <h2 className="text-4xl font-black text-gray-900 mb-2">Create Account</h2>
                <p className="text-gray-400 font-medium mb-8">Join AI Trip Planner today</p>

                <form onSubmit={handleSignup} className="space-y-6 text-left">
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email</label>
                        <input type="email" onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-4 bg-gray-50 rounded-2xl font-bold outline-none focus:ring-2 ring-purple-100" placeholder="you@example.com" />
                    </div>
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Password</label>
                        <input type="password" onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full p-4 bg-gray-50 rounded-2xl font-bold outline-none focus:ring-2 ring-purple-100" placeholder="••••••••" />
                    </div>
                    <button type="submit" className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold shadow-xl hover:bg-purple-700 transition">Sign Up</button>
                </form>

                <p className="mt-8 text-sm text-gray-400 font-bold">
                    Already have an account? <span onClick={() => navigate('/login')} className="text-purple-600 cursor-pointer hover:underline">Log In</span>
                </p>
            </div>
        </div>
    );
};

export default Signup;