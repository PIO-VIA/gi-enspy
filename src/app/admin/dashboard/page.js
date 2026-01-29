'use client';
import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Card,
    CardContent,
    Button,
    alpha,
    useTheme,
    Skeleton
} from '@mui/material';
import {
    Code,
    School,
    Event,
    Groups,
    Add,
    TrendingUp,
    CalendarMonth
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ProjectsService } from '@/lib/services/ProjectsService';
import { TrainingsService } from '@/lib/services/TrainingsService';
import { EventsService } from '@/lib/services/EventsService';
import { MandatesBoardService } from '@/lib/services/MandatesBoardService';

const StatCard = ({ title, value, icon, color, trend, loading }) => {
    const theme = useTheme();

    return (
        <Card
            sx={{
                borderRadius: 3,
                height: '100%',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                border: 'none',
                background: `linear-gradient(135deg, ${alpha(theme.palette[color]?.main || color, 0.05)} 0%, transparent 100%)`,
                transition: 'all 0.3s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 8px 24px ${alpha(theme.palette[color]?.main || color, 0.2)}`,
                }
            }}
        >
            <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700, fontSize: '0.7rem' }}>
                            {title}
                        </Typography>
                        {loading ? (
                            <Skeleton variant="text" width={60} height={48} />
                        ) : (
                            <Typography variant="h3" sx={{ fontWeight: 900, mt: 0.5, color: theme.palette[color]?.main }}>
                                {value}
                            </Typography>
                        )}
                    </Box>
                    <Box
                        sx={{
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            background: `linear-gradient(135deg, ${theme.palette[color]?.main} 0%, ${theme.palette[color]?.dark} 100%)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            boxShadow: `0 4px 12px ${alpha(theme.palette[color]?.main, 0.3)}`,
                        }}
                    >
                        {icon}
                    </Box>
                </Box>
                {trend && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
                        <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 600 }}>
                            {trend} ce mois
                        </Typography>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};

const QuickActionCard = ({ title, description, icon, color, onClick }) => {
    const theme = useTheme();

    return (
        <Paper
            onClick={onClick}
            sx={{
                p: 2.5,
                borderRadius: 2,
                border: `1px solid ${alpha(theme.palette[color]?.main, 0.1)}`,
                cursor: 'pointer',
                transition: 'all 0.3s',
                '&:hover': {
                    bgcolor: alpha(theme.palette[color]?.main, 0.05),
                    borderColor: theme.palette[color]?.main,
                    transform: 'translateY(-2px)',
                    boxShadow: `0 4px 12px ${alpha(theme.palette[color]?.main, 0.15)}`,
                }
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                    sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette[color]?.main, 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: theme.palette[color]?.main,
                    }}
                >
                    {icon}
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {description}
                    </Typography>
                </Box>
                <Add sx={{ color: theme.palette[color]?.main, fontSize: 20 }} />
            </Box>
        </Paper>
    );
};

export default function DashboardPage() {
    const router = useRouter();
    const { user } = useAuth();
    const theme = useTheme();
    const [stats, setStats] = useState({ projects: 0, trainings: 0, events: 0, members: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        setLoading(true);
        try {
            const [projectsRes, trainingsRes, eventsRes, mandatesRes] = await Promise.all([
                ProjectsService.listProjectsApiProjectsGet(),
                TrainingsService.listFormationsApiFormationsGet(),
                EventsService.listEventsApiEventsGet(),
                MandatesBoardService.listMandatesApiMandatesGet(),
            ]);

            const activeMandateMembers = mandatesRes.code === 200
                ? mandatesRes.data?.find(m => m.is_active)?.members?.length || 0
                : 0;

            setStats({
                projects: projectsRes.code === 200 ? projectsRes.data?.length || 0 : 0,
                trainings: trainingsRes.code === 200 ? trainingsRes.data?.length || 0 : 0,
                events: eventsRes.code === 200 ? eventsRes.data?.length || 0 : 0,
                members: activeMandateMembers,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Bonjour';
        if (hour < 18) return 'Bon après-midi';
        return 'Bonsoir';
    };

    return (
        <Box>
            {/* Welcome section */}
            <Box
                sx={{
                    mb: 4,
                    p: 4,
                    borderRadius: 3,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    color: 'white',
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
                }}
            >
                <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, letterSpacing: -1 }}>
                    {getGreeting()}, {user?.full_name || 'Administrateur'} 👋
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    Bienvenue dans votre espace d'administration. Voici un aperçu de l'activité du club.
                </Typography>
            </Box>

            {/* Statistics */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
                    <StatCard
                        title="Projets"
                        value={stats.projects}
                        icon={<Code sx={{ fontSize: 28 }} />}
                        color="primary"
                        trend="+12%"
                        loading={loading}
                    />
                </Box>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
                    <StatCard
                        title="Formations"
                        value={stats.trainings}
                        icon={<School sx={{ fontSize: 28 }} />}
                        color="secondary"
                        trend="+8%"
                        loading={loading}
                    />
                </Box>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
                    <StatCard
                        title="Événements"
                        value={stats.events}
                        icon={<Event sx={{ fontSize: 28 }} />}
                        color="info"
                        trend="+5%"
                        loading={loading}
                    />
                </Box>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
                    <StatCard
                        title="Membres actifs"
                        value={stats.members}
                        icon={<Groups sx={{ fontSize: 28 }} />}
                        color="success"
                        trend="+15%"
                        loading={loading}
                    />
                </Box>
            </Box>

            {/* Quick Actions */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CalendarMonth sx={{ fontSize: 28 }} />
                    Actions rapides
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(25% - 12px)' } }}>
                        <QuickActionCard
                            title="Nouveau projet"
                            description="Ajouter un projet du club"
                            icon={<Code />}
                            color="primary"
                            onClick={() => router.push('/admin/projects')}
                        />
                    </Box>
                    <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(25% - 12px)' } }}>
                        <QuickActionCard
                            title="Nouvelle formation"
                            description="Créer une session de formation"
                            icon={<School />}
                            color="secondary"
                            onClick={() => router.push('/admin/trainings')}
                        />
                    </Box>
                    <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(25% - 12px)' } }}>
                        <QuickActionCard
                            title="Nouvel événement"
                            description="Organiser un hackathon, workshop..."
                            icon={<Event />}
                            color="info"
                            onClick={() => router.push('/admin/events')}
                        />
                    </Box>
                    <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(25% - 12px)' } }}>
                        <QuickActionCard
                            title="Gérer le bureau"
                            description="Mandats et membres du bureau"
                            icon={<Groups />}
                            color="success"
                            onClick={() => router.push('/admin/bureau')}
                        />
                    </Box>
                </Box>
            </Box>

            {/* Recent Activity placeholder */}
            <Paper
                sx={{
                    p: 4,
                    borderRadius: 3,
                    bgcolor: 'white',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                    minHeight: 300,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                    Activités récentes
                </Typography>
                <Box
                    sx={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: alpha(theme.palette.primary.main, 0.03),
                        borderRadius: 2,
                        border: `2px dashed ${alpha(theme.palette.primary.main, 0.1)}`,
                    }}
                >
                    <Box sx={{ textAlign: 'center', py: 6 }}>
                        <CalendarMonth sx={{ fontSize: 64, color: alpha(theme.palette.primary.main, 0.3), mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Fonctionnalité à venir
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Les activités récentes s'afficheront ici
                        </Typography>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}
