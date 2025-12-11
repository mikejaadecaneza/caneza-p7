'use client'
import { useRouter } from 'next/navigation';
import { getToken, logoutUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const CARD_BG = '#233036'; 
const ACCENT_COLOR = '#32bfa3'; 
const MAIN_BG = '#1A2429'; 

export default function DashboardLayout({children}: {
    children: React.ReactNode;
}) {
    
    const router = useRouter();
    const token = getToken();

    if (!token) {
        router.push('/login');
        return null;
    }

    function handleLogout() {
        logoutUser();
        router.push('/login');
    }

    return (
        // Set the default background for the entire dashboard area
        <div className="min-h-screen" style={{ backgroundColor: MAIN_BG }}> 
            
            {/* Dark Header/Navbar */}
            <header 
                className="flex justify-between items-center px-6 py-4 text-white shadow-lg" 
                style={{ backgroundColor: CARD_BG }}
            >
                <Link href="/dashboard">
                    <h1 className="text-2xl font-bold" style={{ color: ACCENT_COLOR }}>
                        Dashboard
                    </h1>
                </Link>
                <Button 
                    className="font-semibold px-4 py-2 rounded transition-colors hover:opacity-90"
                    style={{ backgroundColor: ACCENT_COLOR, color: 'white' }} 
                    onClick={handleLogout}
                >
                    Logout
                </Button>
            </header>
            
            {/* Main Content Area */}
            <div className="p-6">
                {children}
            </div>
        </div>
    );
}