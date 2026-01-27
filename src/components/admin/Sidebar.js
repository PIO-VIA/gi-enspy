'use client';
import React from 'react';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    Button,
    Avatar,
    Paper,
    alpha,
    useTheme,
    IconButton
} from '@mui/material';
import {
    Dashboard,
    Code,
    School,
    Event,
    Groups,
    Logout,
    Person,
    ChevronLeft,
    Menu,
    AdminPanelSettings
} from '@mui/icons-material';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

const DRAWER_WIDTH = 250;
const COLLAPSED_WIDTH = 80;

export default function Sidebar({ collapsed, onToggle }) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuth();
    const theme = useTheme();

    const isSuperAdmin = user?.role === 'SUPER_ADMIN';

    const menuItems = [
        { text: 'Tableau de bord', icon: <Dashboard />, path: '/admin/dashboard' },
        ...(isSuperAdmin ? [{ text: 'Administrateurs', icon: <AdminPanelSettings />, path: '/admin/admins' }] : []),
        { text: 'Projets', icon: <Code />, path: '/admin/projects' },
        { text: 'Formations', icon: <School />, path: '/admin/trainings' },
        { text: 'Événements', icon: <Event />, path: '/admin/events' },
        { text: 'Bureau/Mandats', icon: <Groups />, path: '/admin/bureau' },
    ];

    const handleLogout = () => {
        logout();
        router.push('/admin/login');
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
                flexShrink: 0,
                transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '& .MuiDrawer-paper': {
                    width: collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
                    boxSizing: 'border-box',
                    bgcolor: '#0F172A',
                    color: 'white',
                    borderRight: 'none',
                    boxShadow: '4px 0 24px rgba(0,0,0,0.12)',
                    transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    overflowX: 'hidden',
                },
            }}
        >
            {/* Header / Toggle */}
            <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: collapsed ? 'center' : 'space-between',
                p: 2,
                minHeight: 64
            }}>
                {!collapsed && (
                    <Typography variant="h6" sx={{ fontWeight: 900, color: theme.palette.primary.main, ml: 1 }}>
                        GI ADMIN
                    </Typography>
                )}
                <IconButton 
                    onClick={onToggle}
                    sx={{ color: 'rgba(255, 255, 255, 0.6)', '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' } }}
                >
                    {collapsed ? <Menu /> : <ChevronLeft />}
                </IconButton>
            </Box>

            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.05)' }} />

            {/* Menu items */}
            <Box sx={{ flex: 1, py: 2, px: 1.5 }}>
                <List sx={{ p: 0 }}>
                    {menuItems.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                                <ListItemButton
                                    component={Link}
                                    href={item.path}
                                    sx={{
                                        borderRadius: 2,
                                        py: 1.5,
                                        justifyContent: collapsed ? 'center' : 'flex-start',
                                        bgcolor: isActive ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                                        color: isActive ? theme.palette.primary.main : 'rgba(255, 255, 255, 0.7)',
                                        '&:hover': {
                                            bgcolor: isActive ? alpha(theme.palette.primary.main, 0.15) : 'rgba(255, 255, 255, 0.05)',
                                            color: isActive ? theme.palette.primary.main : 'white',
                                        },
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            color: 'inherit',
                                            minWidth: collapsed ? 0 : 40,
                                            display: 'flex',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>
                                    {!collapsed && (
                                        <ListItemText
                                            primary={item.text}
                                            primaryTypographyProps={{
                                                fontWeight: isActive ? 700 : 500,
                                                fontSize: '0.9rem',
                                            }}
                                        />
                                    )}
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>
            </Box>

            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.05)' }} />

            {/* User profile section */}
            <Box sx={{ p: 2 }}>
                {!collapsed ? (
                    <Box sx={{ mb: 2 }}>
                         <Paper
                            sx={{
                                p: 1.5,
                                bgcolor: alpha('#fff', 0.03),
                                borderRadius: 2,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.5,
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                            }}
                        >
                            <Avatar sx={{ bgcolor: theme.palette.secondary.main, width: 32, height: 32 }}>
                                {user?.full_name?.[0] || <Person />}
                            </Avatar>
                            <Box sx={{ overflow: 'hidden' }}>
                                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', noWrap: true }}>
                                    {user?.full_name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.4)', display: 'block', fontSize: '0.7rem', noWrap: true }}>
                                    {user?.email}
                                </Typography>
                            </Box>
                        </Paper>
                    </Box>
                ) : (
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                         <Avatar sx={{ bgcolor: theme.palette.secondary.main, width: 32, height: 32 }}>
                            {user?.full_name?.[0] || <Person />}
                        </Avatar>
                    </Box>
                )}

                <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    onClick={handleLogout}
                    sx={{
                        borderRadius: 2,
                        minWidth: 0,
                        p: collapsed ? 1 : '8px 16px',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        borderColor: 'rgba(239, 68, 68, 0.3)',
                        color: '#EF4444',
                        textTransform: 'none',
                        fontSize: '0.85rem',
                        '&:hover': {
                            bgcolor: alpha('#EF4444', 0.05),
                            borderColor: '#EF4444',
                        }
                    }}
                >
                    <Logout sx={{ fontSize: '1.2rem', mr: collapsed ? 0 : 1.5 }} />
                    {!collapsed && 'Déconnexion'}
                </Button>
            </Box>
        </Drawer>
    );
}
