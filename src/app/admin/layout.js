'use client';
import React, { useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useAuth, AuthProvider } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import { NotificationProvider } from '@/context/NotificationContext';

const AdminContent = ({ children }) => {
    const { user, loading } = useAuth();
    const [isCollapsed, setIsCollapsed] = React.useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Basic auth protection
        if (!loading && !user && pathname !== '/admin/login') {
            router.push('/admin/login');
        }
        if (!loading && user && pathname === '/admin/login') {
            router.push('/admin/dashboard');
        }
    }, [user, loading, pathname, router]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#000' }}>
                <CircularProgress color="primary" />
            </Box>
        );
    }

    // Allow focus on login page
    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    // If not logged in and not on login page, wait for redirect
    if (!user) return null;

    // Main admin layout
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F8FAFC' }}>
            <Sidebar collapsed={isCollapsed} onToggle={() => setIsCollapsed(!isCollapsed)} />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'margin 0.3s ease',
                    width: isCollapsed ? 'calc(100% - 80px)' : 'calc(100% - 250px)',
                }}
            >
                <Box
                    sx={{
                        flex: 1,
                        maxWidth: '1600px',
                        width: '100%',
                        mx: 'auto',
                        p: 3,
                        color: '#1a1a1a',
                    }}
                >
                    {children}
                </Box>
            </Box>
        </Box>
    );
};

export default function AdminLayout({ children }) {
    return (
        <AuthProvider>
            <NotificationProvider>
                <AdminContent>{children}</AdminContent>
            </NotificationProvider>
        </AuthProvider>
    );
}
