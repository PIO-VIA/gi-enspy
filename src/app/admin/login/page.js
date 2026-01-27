'use client';
import React, { useState } from 'react';
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Alert,
    IconButton,
    InputAdornment,
    CircularProgress,
    useTheme,
    alpha
} from '@mui/material';
import { Visibility, VisibilityOff, LockOutlined, LoginOutlined } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const router = useRouter();
    const theme = useTheme();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const result = await login({ email, password });

        if (result.success) {
            router.push('/admin/dashboard');
        } else {
            setError(result.message);
            setIsLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                position: 'relative',
                overflow: 'hidden',
                py: 12
            }}
        >
            {/* Animated background elements */}
            <Box
                component={motion.div}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                sx={{
                    position: 'absolute',
                    top: '10%',
                    right: '10%',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, #D0600E 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: 0
                }}
            />

            <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    {/* Logo and branding */}
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
                        >
                            <Box
                                sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: 'white',
                                    borderRadius: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mx: 'auto',
                                    mb: 3,
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                                    background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
                                }}
                            >
                                <LockOutlined sx={{ fontSize: 40, color: '#D0600E' }} />
                            </Box>
                        </motion.div>
                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 900,
                                color: 'white',
                                letterSpacing: -1,
                                mb: 1,
                            }}
                        >
                            Administration
                        </Typography>
                        <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.7)', fontWeight: 500 }}>
                            Club Génie Informatique - ENSPY
                        </Typography>
                    </Box>

                    <Paper
                        component={motion.div}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        elevation={0}
                        sx={{
                            p: { xs: 3, md: 5 },
                            borderRadius: 4,
                            bgcolor: 'rgba(15, 23, 42, 0.8)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                        }}
                    >
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 700,
                                mb: 1,
                                textAlign: 'center',
                                color: 'white'
                            }}
                        >
                            Espace Personnel
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'rgba(255, 255, 255, 0.5)',
                                mb: 4,
                                textAlign: 'center'
                            }}
                        >
                            Veuillez vous identifier pour continuer
                        </Typography>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Alert
                                    severity="error"
                                    sx={{
                                        mb: 3,
                                        borderRadius: 2,
                                        bgcolor: 'rgba(211, 47, 47, 0.1)',
                                        color: '#ffcdd2',
                                        border: '1px solid rgba(211, 47, 47, 0.3)',
                                        '& .MuiAlert-icon': {
                                            color: '#ef5350'
                                        }
                                    }}
                                >
                                    {error}
                                </Alert>
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <TextField
                                fullWidth
                                label="Adresse email"
                                type="email"
                                variant="outlined"
                                margin="normal"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                sx={{
                                    mb: 2,
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2,
                                        bgcolor: 'rgba(255, 255, 255, 0.03)',
                                        color: 'white',
                                        '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                                        '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                                        '&.Mui-focused fieldset': { borderColor: '#D0600E' },
                                    },
                                    '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.5)' },
                                    '& .MuiInputLabel-root.Mui-focused': { color: '#D0600E' },
                                }}
                            />
                            <TextField
                                fullWidth
                                label="Mot de passe"
                                type={showPassword ? 'text' : 'password'}
                                variant="outlined"
                                margin="normal"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                                sx={{ color: 'rgba(255, 255, 255, 0.3)' }}
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{
                                    mb: 3,
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2,
                                        bgcolor: 'rgba(255, 255, 255, 0.03)',
                                        color: 'white',
                                        '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                                        '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                                        '&.Mui-focused fieldset': { borderColor: '#D0600E' },
                                    },
                                    '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.5)' },
                                    '& .MuiInputLabel-root.Mui-focused': { color: '#D0600E' },
                                }}
                            />

                            <Button
                                fullWidth
                                type="submit"
                                variant="contained"
                                size="large"
                                disabled={isLoading}
                                endIcon={!isLoading && <LoginOutlined />}
                                sx={{
                                    py: 1.8,
                                    fontWeight: 700,
                                    fontSize: '1rem',
                                    textTransform: 'none',
                                    borderRadius: 2,
                                    bgcolor: '#D0600E',
                                    boxShadow: '0 8px 16px rgba(208, 96, 14, 0.3)',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        bgcolor: '#E87D40',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 12px 20px rgba(208, 96, 14, 0.4)',
                                    },
                                    '&:active': {
                                        transform: 'translateY(0)',
                                    },
                                    '&.Mui-disabled': {
                                        bgcolor: 'rgba(208, 96, 14, 0.3)',
                                        color: 'rgba(255, 255, 255, 0.3)'
                                    }
                                }}
                            >
                                {isLoading ? (
                                    <CircularProgress size={24} color="inherit" />
                                ) : (
                                    'Se connecter'
                                )}
                            </Button>
                        </form>

                        <Box sx={{ mt: 3, textAlign: 'center' }}>
                            <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.3)' }}>
                                Accès réservé aux administrateurs
                            </Typography>
                        </Box>
                    </Paper>

                    <Box sx={{ mt: 4, textAlign: 'center' }}>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.4)' }}>
                            © 2026 Club Génie Informatique ENSPY.
                        </Typography>
                    </Box>
                </motion.div>
            </Container>
        </Box>
    );
}
