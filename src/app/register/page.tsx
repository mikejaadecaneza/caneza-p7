'use client';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

import { API_BASE } from '@/lib/config';


const CARD_BG = '#233036'; 
const ACCENT_COLOR = '#32bfa3';
const MAIN_BG = '#1A2429'; 

export default function RegisterPage() {

    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleRegister(e: FormEvent) {
        e.preventDefault();
        setError('');
        
        const res = await fetch(`${API_BASE}/register`, { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });

        const data = await res.json();
        if (!res.ok) {
            setError(data.message || 'Register failed');
            return;
        }

        router.push('/login');
    }

    return (
        // Set the main screen background color here
        <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: MAIN_BG }}>
            {/* Main Register Card Container */}
            <Card 
                className="w-full max-w-sm p-8 rounded-xl shadow-2xl" 
                style={{ backgroundColor: CARD_BG, color: '#f0f0f0', border: 'none' }}
            >
                <CardContent className="p-0">
                    <h1 className="text-3xl font-semibold mb-8 text-center" style={{ color: ACCENT_COLOR }}>
                        Register
                    </h1>
                    
                    <form onSubmit={handleRegister} className="space-y-6">
                        {/* Username/Email Input */}
                        <div className="relative">
                            <svg 
                                className="absolute left-0 top-1/2 -translate-y-1/2 ml-1 h-5 w-5 text-zinc-400" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24" 
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <Input
                                placeholder="Choose Username or Email"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full pl-8 pb-1 pt-1 h-auto bg-transparent border-t-0 border-l-0 border-r-0 border-b-2 rounded-none focus:ring-0 focus:outline-none placeholder-zinc-400 text-white"
                                style={{ borderColor: '#607d8b' }}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative">
                            <svg 
                                className="absolute left-0 top-1/2 -translate-y-1/2 ml-1 h-5 w-5 text-zinc-400" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24" 
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6-6h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                            </svg>
                            <Input
                                type="password"
                                placeholder="Create Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-8 pb-1 pt-1 h-auto bg-transparent border-t-0 border-l-0 border-r-0 border-b-2 rounded-none focus:ring-0 focus:outline-none placeholder-zinc-400 text-white"
                                style={{ borderColor: '#607d8b' }}
                            />
                        </div>

                        {error && <p className="text-red-400 text-sm">{error}</p>}
                        
                        {/* Register Button */}
                        <Button 
                            className="w-full mt-8 h-12 text-white font-bold text-lg rounded-md hover:opacity-90 transition-opacity" 
                            style={{ backgroundColor: ACCENT_COLOR }} 
                            type="submit"
                        >
                            Create an account
                        </Button>
                    </form>

                    {/* Back to Login Link */}
                    <div className="text-center mt-4">
                        <span className="text-zinc-400">Already have an account? </span>
                        <a 
                            className="font-bold cursor-pointer hover:underline" 
                            style={{ color: ACCENT_COLOR }}
                            onClick={() => router.push('/login')}
                        >
                            Back to Login
                        </a>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}