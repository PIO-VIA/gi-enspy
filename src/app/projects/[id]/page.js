'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
    Box,
    Container,
    Typography,
    Button,
    Chip,
    Paper,
    Divider,
    useTheme,
    IconButton,
    Breadcrumbs,
    Link as MuiLink
} from '@mui/material';
import {
    ArrowBack,
    Code,
    CalendarToday,
    CheckCircle,
    Construction,
    Science,
    Launch,
    ChevronRight
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { projectsData } from '@/data/projects';

export default function ProjectDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const theme = useTheme();
    const [project, setProject] = useState(null);

    useEffect(() => {
        const foundProject = projectsData.find(p => p.id === parseInt(id));
        if (foundProject) {
            setProject(foundProject);
        }
    }, [id]);

    if (!project) {
        return (
            <Box sx={{ py: 20, textAlign: 'center' }}>
                <Typography variant="h4">Projet non trouvé</Typography>
                <Button component={Link} href="/activities" sx={{ mt: 2 }}>
                    Retour aux projets
                </Button>
            </Box>
        );
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Terminé': return <CheckCircle sx={{ fontSize: 20, mr: 1 }} />;
            case 'En cours': return <Construction sx={{ fontSize: 20, mr: 1 }} />;
            case 'Prototype': return <Science sx={{ fontSize: 20, mr: 1 }} />;
            default: return null;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Terminé': return 'success';
            case 'En cours': return 'warning';
            case 'Prototype': return 'info';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ bgcolor: 'background.default', pb: 10 }}>
            {/* Header / Hero Section */}
            <Box
                sx={{
                    bgcolor: 'primary.main',
                    color: 'white',
                    pt: 15,
                    pb: 8,
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Abstract Background Shapes */}
                <Box
                    sx={{
                        position: 'absolute',
                        width: '40vw',
                        height: '40vw',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)',
                        top: '-20vw',
                        right: '-10vw',
                    }}
                />

                <Container maxWidth="lg">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Breadcrumbs
                            separator={<ChevronRight sx={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 16 }} />}
                            sx={{ mb: 3 }}
                        >
                            <MuiLink component={Link} href="/" sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: 'white' } }}>
                                Accueil
                            </MuiLink>
                            <MuiLink component={Link} href="/activities" sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: 'white' } }}>
                                Projets
                            </MuiLink>
                            <Typography sx={{ color: 'white' }}>{project.title}</Typography>
                        </Breadcrumbs>

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
                            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 66.66%' } }}>
                                <Chip
                                    label={project.category}
                                    sx={{
                                        bgcolor: 'rgba(255, 255, 255, 0.2)',
                                        color: 'white',
                                        fontWeight: 700,
                                        mb: 2
                                    }}
                                />
                                <Typography variant="h1" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                                    {project.title}
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        {getStatusIcon(project.status)}
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                            {project.status}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </motion.div>
                </Container>
            </Box>

            {/* Content Section */}
            <Container maxWidth="lg" sx={{ mt: -6, position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
                    <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 66.66%' } }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
                                <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
                                    À propos du projet
                                </Typography>
                                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.8, fontSize: '1.1rem' }}>
                                    {project.detailedDescription || project.description}
                                </Typography>

                                <Divider sx={{ my: 4 }} />

                                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                                    Objectifs du projet
                                </Typography>
                                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.8 }}>
                                    Ce projet vise à fournir une solution innovante et performante répondant aux besoins spécifiques de la communauté estudiantine de l'ENSPY. Développé par les membres talentueux du Club GI, il démontre notre capacité à transformer des idées complexes en outils concrets.
                                </Typography>

                                <Box sx={{ mt: 5 }}>
                                    <Button
                                        variant="contained"
                                        startIcon={<ArrowBack />}
                                        onClick={() => router.back()}
                                        sx={{ borderRadius: 2, px: 3 }}
                                    >
                                        Retour aux projets
                                    </Button>
                                </Box>
                            </Paper>
                        </motion.div>
                    </Box>

                    <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 33.33%' } }}>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 10px 30px rgba(0,0,0,0.08)', mb: 4 }}>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                                    Technologies utilisées
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                    {project.tech.map((t, i) => (
                                        <Chip
                                            key={i}
                                            label={t}
                                            icon={<Code sx={{ fontSize: '14px !important' }} />}
                                            variant="outlined"
                                            sx={{ borderRadius: 1.5, fontWeight: 600 }}
                                        />
                                    ))}
                                </Box>
                            </Paper>

                            <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 10px 30px rgba(0,0,0,0.08)', bgcolor: 'primary.main', color: 'white' }}>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                                    Vous souhaitez contribuer ?
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                                    Rejoignez l'équipe de développement et aidez-nous à faire évoluer ce projet.
                                </Typography>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    sx={{
                                        bgcolor: 'white',
                                        color: 'primary.main',
                                        '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.9)' }
                                    }}
                                    component={Link}
                                    href="/contact"
                                >
                                    Nous contacter
                                </Button>
                            </Paper>
                        </motion.div>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
