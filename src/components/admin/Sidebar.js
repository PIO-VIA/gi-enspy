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
    useTheme
} from '@mui/material';
import {
    Dashboard,
    Code,
    School,
    Event,
    Groups,
    Logout,
    Person
} from '@mui/icons-material';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

const DRAWER_WIDTH = 250;

const menuItems = [
    { text: 'Tableau de bord', icon: <Dashboard />, path: '/admin/dashboard' },
    { text: 'Projets', icon: <Code />, path: '/admin/projects' },
    { text: 'Formations', icon: <School />, path: '/admin/trainings' },
    { text: 'Événements', icon: <Event />, path: '/admin/events' },
    { text: 'Bureau/Mandats', icon: <Groups />, path: '/admin/bureau' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuth();
    const theme = useTheme();

    const handleLogout = () => {
        logout();
        router.push('/admin/login');
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: DRAWER_WIDTH,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: DRAWER_WIDTH,
                    boxSizing: 'border-box',
                    bgcolor: '#0F172A',
                    color: 'white',
                    borderRight: 'none',
                    boxShadow: '4px 0 24px rgba(0,0,0,0.12)',
                },
            }}
        >
            {/* Logo and branding */}
            <Box
                sx={{
                    p: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 100%)`,
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                }}
            >
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                    }}
                >
                    <Typography sx={{ fontWeight: 900, fontSize: '1.2rem' }}>GI</Typography>
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: -0.5, lineHeight: 1.2 }}>
                        GI Admin
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                        Gestion du club
                    </Typography>
                </Box>
            </Box>

            {/* Menu items */}
            <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
                <List sx={{ p: 0 }}>
                    {menuItems.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                                <ListItemButton
                                    component={Link}
                                    href={item.path}
                                    sx={{
                                        borderRadius: 2,
                                        py: 1.5,
                                        position: 'relative',
                                        bgcolor: isActive ? alpha(theme.palette.primary.main, 0.15) : 'transparent',
                                        color: isActive ? theme.palette.primary.main : 'rgba(255, 255, 255, 0.7)',
                                        transition: 'all 0.3s',
                                        '&::before': isActive ? {
                                            content: '""',
                                            position: 'absolute',
                                            left: 0,
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            width: 4,
                                            height: '60%',
                                            bgcolor: theme.palette.primary.main,
                                            borderRadius: '0 4px 4px 0',
                                        } : {},
                                        '&:hover': {
                                            bgcolor: isActive
                                                ? alpha(theme.palette.primary.main, 0.2)
                                                : 'rgba(255, 255, 255, 0.05)',
                                            color: isActive ? theme.palette.primary.main : 'white',
                                            transform: 'translateX(4px)',
                                        },
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            color: 'inherit',
                                            minWidth: 44,
                                            '& svg': {
                                                fontSize: '1.4rem',
                                            }
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.text}
                                        primaryTypographyProps={{
                                            fontWeight: isActive ? 700 : 500,
                                            fontSize: '0.95rem',
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>
            </Box>

            {/* User profile section */}
            <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <Paper
                    sx={{
                        p: 2,
                        bgcolor: alpha('#fff', 0.05),
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        mb: 2,
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        transition: 'all 0.3s',
                        '&:hover': {
                            bgcolor: alpha('#fff', 0.08),
                        }
                    }}
                >
                    <Avatar
                        sx={{
                            bgcolor: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
                            width: 40,
                            height: 40,
                        }}
                    >
                        <Person />
                    </Avatar>
                    <Box sx={{ overflow: 'hidden', flex: 1 }}>
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 600,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }}
                        >
                            {user?.full_name || 'Administrateur'}
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                color: 'rgba(255, 255, 255, 0.5)',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: 'block',
                            }}
                        >
                            {user?.email || 'admin@enspy.cm'}
                        </Typography>
                    </Box>
                </Paper>

                <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    startIcon={<Logout />}
                    onClick={handleLogout}
                    sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                        fontWeight: 600,
                        py: 1,
                        borderColor: 'rgba(239, 68, 68, 0.3)',
                        color: '#EF4444',
                        transition: 'all 0.3s',
                        '&:hover': {
                            borderColor: '#EF4444',
                            bgcolor: alpha('#EF4444', 0.1),
                            transform: 'translateY(-2px)',
                        }
                    }}
                >
                    Déconnexion
                </Button>

                <Box sx={{ mt: 2, textAlign: 'center' }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.3)' }}>
                        Version 1.0.0
                    </Typography>
                </Box>
            </Box>
        </Drawer>
    );
}
