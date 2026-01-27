'use client';
import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Chip,
    CircularProgress,
    Alert,
    Avatar,
    Grid,
    alpha,
    useTheme,
    Tooltip,
} from '@mui/material';
import {
    Add,
    Delete,
    Refresh,
    AdminPanelSettings,
    Person,
    Email,
    Lock,
    Badge as BadgeIcon,
} from '@mui/icons-material';
import { AdministrationService } from '@/lib/services/AdministrationService';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useNotification } from '@/context/NotificationContext';

export default function AdminsManagement() {
    const theme = useTheme();
    const { notify } = useNotification();
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
        role: 'ADMIN'
    });

    useEffect(() => {
        if (!authLoading && user?.role !== 'SUPER_ADMIN') {
            router.push('/admin/dashboard');
        } else {
            fetchAdmins();
        }
    }, [user, authLoading]);

    const fetchAdmins = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await AdministrationService.listAdminsApiAdminsGet();
            if (response.code === 200) {
                setAdmins(response.data);
            } else {
                setError(response.message || 'Erreur lors du chargement des administrateurs');
            }
        } catch (err) {
            setError('Erreur lors du chargement des administrateurs');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenDialog = () => {
        setFormData({
            full_name: '',
            email: '',
            password: '',
            role: 'ADMIN'
        });
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const response = await AdministrationService.createAdminApiAdminsPost(formData);
            if (response.code === 200 || response.code === 201) {
                notify('Administrateur créé avec succès !', 'success');
                fetchAdmins();
                handleCloseDialog();
            } else {
                const errorMsg = response.message || 'Erreur lors de la création';
                setError(errorMsg);
                notify(errorMsg, 'error');
            }
        } catch (err) {
            console.error('Create admin error:', err);
            const errorMsg = 'Une erreur inattendue est survenue lors de la création.';
            setError(errorMsg);
            notify(errorMsg, 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (id === user?.id) {
            notify("Vous ne pouvez pas supprimer votre propre compte.", 'warning');
            return;
        }
        if (window.confirm('Voulez-vous vraiment supprimer cet administrateur ?')) {
            try {
                const response = await AdministrationService.deleteAdminApiAdminsAdminIdDelete(id);
                if (response.code === 200) {
                    notify('Administrateur supprimé avec succès !', 'success');
                    fetchAdmins();
                } else {
                    const errorMsg = response.message || 'Erreur lors de la suppression';
                    setError(errorMsg);
                    notify(errorMsg, 'error');
                }
            } catch (err) {
                const errorMsg = 'Erreur lors de la suppression';
                setError(errorMsg);
                notify(errorMsg, 'error');
            }
        }
    };

    if (authLoading || (user && user.role !== 'SUPER_ADMIN')) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -1, mb: 0.5 }}>
                        Gestion des Administrateurs
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Gérez les accès à la plateforme d'administration
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Tooltip title="Actualiser">
                        <IconButton
                            onClick={fetchAdmins}
                            disabled={loading}
                            sx={{
                                bgcolor: 'white',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.05) }
                            }}
                        >
                            <Refresh />
                        </IconButton>
                    </Tooltip>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleOpenDialog}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            bgcolor: '#D0600E',
                            '&:hover': { bgcolor: '#E87D40' },
                            boxShadow: `0 4px 12px ${alpha('#D0600E', 0.3)}`,
                        }}
                    >
                        Nouvel Admin
                    </Button>
                </Box>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

            <TableContainer
                component={Paper}
                sx={{
                    borderRadius: 3,
                    overflow: 'hidden',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                    bgcolor: 'white'
                }}
            >
                <Table>
                    <TableHead sx={{ bgcolor: alpha('#0F172A', 0.02) }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 800 }}>Nom complet</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Email</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Rôle</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Statut</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 800 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : admins.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                                    <Typography color="text.secondary">Aucun administrateur trouvé</Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            admins.map((admin) => (
                                <TableRow key={admin.id} hover>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Avatar sx={{ bgcolor: admin.role === 'SUPER_ADMIN' ? '#D0600E' : '#334155' }}>
                                                {admin.full_name[0]}
                                            </Avatar>
                                            <Typography sx={{ fontWeight: 600 }}>{admin.full_name}</Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>{admin.email}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={admin.role}
                                            size="small"
                                            color={admin.role === 'SUPER_ADMIN' ? 'primary' : 'default'}
                                            sx={{ fontWeight: 700, borderRadius: 1 }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={admin.is_active ? 'Actif' : 'Inactif'}
                                            size="small"
                                            color={admin.is_active ? 'success' : 'error'}
                                            variant="outlined"
                                            sx={{ fontWeight: 700, borderRadius: 1 }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => handleDelete(admin.id)}
                                            disabled={admin.id === user?.id}
                                            sx={{ '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.1) } }}
                                        >
                                            <Delete fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ fontWeight: 800 }}>Créer un administrateur</DialogTitle>
                <form onSubmit={handleSubmit}>
                    <DialogContent dividers>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Nom complet"
                                    required
                                    value={formData.full_name}
                                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                    InputProps={{ startAdornment: <BadgeIcon sx={{ color: 'action.active', mr: 1 }} /> }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    InputProps={{ startAdornment: <Email sx={{ color: 'action.active', mr: 1 }} /> }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Mot de passe"
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    InputProps={{ startAdornment: <Lock sx={{ color: 'action.active', mr: 1 }} /> }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Rôle"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    InputProps={{ startAdornment: <AdminPanelSettings sx={{ color: 'action.active', mr: 1 }} /> }}
                                >
                                    <MenuItem value="ADMIN">Administrateur</MenuItem>
                                    <MenuItem value="SUPER_ADMIN">Super Administrateur</MenuItem>
                                </TextField>
                            </Grid>
                        </Grid>
                    </DialogContent>
                    <DialogActions sx={{ p: 2 }}>
                        <Button onClick={handleCloseDialog}>Annuler</Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={submitting}
                            sx={{ bgcolor: '#D0600E', '&:hover': { bgcolor: '#E87D40' } }}
                        >
                            {submitting ? <CircularProgress size={24} color="inherit" /> : 'Créer'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
}
