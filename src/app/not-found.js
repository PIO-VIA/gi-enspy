'use client';
import React from 'react';
import { Box, Container, Typography, Button, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Home, SentimentDissatisfied } from '@mui/icons-material';

const MotionBox = motion(Box);
const MotionTypography = motion(Typography);

export default function NotFound() {
    const theme = useTheme();

    return (
        <Box
            sx={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'background.default',
                position: 'relative',
                overflow: 'hidden',
                py: 10
            }}
        >
            {/* Background Decorative Elements */}
            <Box
                sx={{
                    position: 'absolute',
                    width: '40vw',
                    height: '40vw',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(25, 118, 210, 0.05) 0%, rgba(25, 118, 210, 0) 70%)',
                    top: '-10vw',
                    right: '-5vw',
                    zIndex: 0,
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    width: '30vw',
                    height: '30vw',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 64, 129, 0.05) 0%, rgba(255, 64, 129, 0) 70%)',
                    bottom: '5vw',
                    left: '-10vw',
                    zIndex: 0,
                }}
            />

            <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <MotionBox
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    sx={{ mb: 4 }}
                >
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '8rem', md: '12rem' },
                            fontWeight: 900,
                            color: 'primary.main',
                            lineHeight: 1,
                            mb: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            letterSpacing: -5
                        }}
                    >
                        4
                        <MotionBox
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                            sx={{ display: 'inline-block' }}
                        >
                            <SentimentDissatisfied sx={{ fontSize: { xs: '6rem', md: '10rem' }, color: 'secondary.main', mx: -1 }} />
                        </MotionBox>
                        4
                    </Typography>
                </MotionBox>

                <MotionTypography
                    variant="h4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}
                >
                    Oups ! La page est introuvable.
                </MotionTypography>

                <MotionTypography
                    variant="body1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    sx={{ mb: 6, color: 'text.secondary', maxWidth: 600, mx: 'auto' }}
                >
                    Il semble que vous vous soyez perdu dans les méandres du code.
                    La page que vous recherchez n'existe pas ou a été déplacée.
                </MotionTypography>

                <MotionBox
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <Button
                        component={Link}
                        href="/"
                        variant="contained"
                        size="large"
                        startIcon={<Home />}
                        sx={{
                            px: 4,
                            py: 1.5,
                            borderRadius: 8,
                            fontWeight: 600,
                            textTransform: 'none',
                            fontSize: '1.1rem',
                            boxShadow: theme.shadows[4],
                            '&:hover': {
                                transform: 'translateY(-3px)',
                                boxShadow: theme.shadows[8],
                            },
                            transition: 'all 0.3s ease'
                        }}
                    >
                        Retourner à l'accueil
                    </Button>
                </MotionBox>
            </Container>
        </Box>
    );
}
