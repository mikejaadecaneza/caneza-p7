'use client';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { saveToken } from '@/lib/auth';
import { Button } from '@/components/ui/button'; 
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

import { API_BASE } from '@/lib/config';

// Custom colors to match the image design:
const CARD_BG = '#233036'; 
const ACCENT_COLOR = '#32bfa3'; 
const MAIN_BG = '#1A2429'; 

export default function LoginPage() {
    
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');

    async function handleLogin(e: FormEvent) {
        e.preventDefault();
        setError('');
        
        const res = await fetch(`${API_BASE}/login`, { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });

        const data = await res.json();
        if (!res.ok) {
            setError(data.message || 'Login failed');
            return;
        }

        saveToken(data.accessToken);
        router.push('/dashboard');
    }

    return (
        // Set the main screen background color here
        <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: MAIN_BG }}>
            {/* Main Login Card Container */}
            <Card 
                className="w-full max-w-sm p-8 rounded-xl shadow-2xl" 
                style={{ backgroundColor: CARD_BG, color: '#f0f0f0', border: 'none' }}
            >
                <CardContent className="p-0">
                    <h1 className="text-3xl font-semibold mb-8 text-center" style={{ color: ACCENT_COLOR }}>
                        Log in
                    </h1>
                    
                    <form onSubmit={handleLogin} className="space-y-6">
                        {/* Email Address Input */}
                        <div className="relative">
                            <svg 
                                className="absolute left-0 top-1/2 -translate-y-1/2 ml-1 h-5 w-5 text-zinc-400" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24" 
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-17 4v6a2 2 0 002 2h12a2 2 0 002-2v-6" />
                            </svg>
                            <Input
                                placeholder="Username"
                                type="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full pl-8 pb-1 pt-1 h-auto bg-transparent border-t-0 border-l-0 border-r-0 border-b-2 rounded-none focus:ring-0 focus:outline-none placeholder-zinc-400 text-white"
                                style={{ borderColor: '#607d8b' }}
                            />
                            <svg 
                                className="absolute right-0 top-1/2 -translate-y-1/2 mr-1 h-5 w-5" 
                                fill="none" 
                                stroke={ACCENT_COLOR} 
                                viewBox="0 0 24 24" 
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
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
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-8 pb-1 pt-1 h-auto bg-transparent border-t-0 border-l-0 border-r-0 border-b-2 rounded-none focus:ring-0 focus:outline-none placeholder-zinc-400 text-white"
                                style={{ borderColor: '#607d8b' }}
                            />
                            <svg 
                                className="absolute right-0 top-1/2 -translate-y-1/2 mr-1 h-5 w-5" 
                                fill="none" 
                                stroke={ACCENT_COLOR} 
                                viewBox="0 0 24 24" 
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        
                        {error && <p className="text-red-400 text-sm">{error}</p>}
                        
                        {/* Login Button */}
                        <Button 
                            className="w-full mt-8 h-12 text-white font-bold text-lg rounded-md hover:opacity-90 transition-opacity" 
                            style={{ backgroundColor: ACCENT_COLOR }} 
                            type="submit"
                        >
                            Login to your account
                        </Button>
                    </form>

                    {/* Footer Links */}
                    <div className="flex justify-between items-center text-sm mt-4">
                        {/* Remember Me Checkbox */}
                        <div className="flex items-center text-zinc-400">
                            <div 
                                className="w-4 h-4 rounded-full mr-2 cursor-pointer flex items-center justify-center border-2" 
                                style={{ 
                                    borderColor: rememberMe ? ACCENT_COLOR : '#607d8b',
                                    backgroundColor: rememberMe ? ACCENT_COLOR : 'transparent',
                                }}
                                onClick={() => setRememberMe(!rememberMe)}
                            >
                                {rememberMe && (
                                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#fff' }}></div>
                                )}
                            </div>
                            <span>Remember me</span>
                        </div>
                        
                        {/* New here? Sign in! */}
                        <div>
                            <span className="text-zinc-400">New here? </span>
                            <a 
                                className="font-bold cursor-pointer hover:underline" 
                                style={{ color: ACCENT_COLOR }}
                                onClick={() => router.push('/register')}
                            >
                                Sign in!
                            </a>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}