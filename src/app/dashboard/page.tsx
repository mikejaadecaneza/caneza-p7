"use client";
import { getToken } from "@/lib/auth";
import { jwtDecode } from "jwt-decode";
import React, { useEffect } from "react";


const ACCENT_COLOR = '#32bfa3';

const CONTENT_BOX_BG = '#2A3C44'; 

interface JwtPayload {
    sub: number; username: string; role: string; exp: number; iat: number;
}

export default function DashboardHome() {
    
    const token = getToken();
    let username = "Guest";

    if (token) {
        try {
        const decoded = jwtDecode<JwtPayload>(token); 

        if (decoded.username) {
                username = decoded.username;
        }
        } catch (e) {
            console.error("Token decoding failed:", e);
        }
    }

    return (
        // Content container with white text
        <div className="text-white p-6 rounded-lg shadow-xl" style={{ backgroundColor: CONTENT_BOX_BG }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: ACCENT_COLOR }}>Welcome, {username}</h2>
            {token && (
                <>
                    <p className="font-medium mb-1 text-zinc-300">Your Bearer Token (for debugging/info):</p>
                    {/* Token display box with deep dark background */}
                    <pre className="p-3 bg-[#1A2429] text-xs mt-1 break-all rounded-md text-slate-200 overflow-x-auto">
                        {token}
                    </pre>
                </>
            )}
        </div>
    );
}