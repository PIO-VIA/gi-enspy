'use client';
import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Grid,
    Avatar,
    Chip,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    CircularProgress,
    Alert,
    Tooltip,
    alpha,
    useTheme
} from '@mui/material';
import {
    Add,
    Refresh,
    ExpandMore,
    PersonAdd,
    Groups as GroupsIcon,
    CloudUpload,
    LinkedIn,
    Delete,
    Edit
} from '@mui/icons-material';
import { MandatesBoardService } from '@/lib/services/MandatesBoardService';
import { uploadImage } from '@/lib/services/cloudinary';
import { useNotification } from '@/context/NotificationContext';

export default function BureauManagement() {
    const theme = useTheme();
    const { notify } = useNotification();
    const [mandates, setMandates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Mandate Dialog
    const [openMandateDialog, setOpenMandateDialog] = useState(false);
    const [mandateFormData, setMandateFormData] = useState({
        name: '',
        start_year: new Date().getFullYear(),
        end_year: new Date().getFullYear() + 1,
        is_active: true,
        slogan: '',
        group_photo_url: ''
    });
    const [mandateSubmitting, setMandateSubmitting] = useState(false);

    // Member Dialog
    const [openMemberDialog, setOpenMemberDialog] = useState(false);
    const [selectedMandateId, setSelectedMandateId] = useState(null);
    const [memberFormData, setMemberFormData] = useState({
        first_name: '',
        last_name: '',
        position: '',
        bio: '',
        linkedin_url: '',
        order: 0
    });
    const [memberFile, setMemberFile] = useState(null);
    const [memberPreview, setMemberPreview] = useState('');
    const [memberSubmitting, setMemberSubmitting] = useState(false);

    useEffect(() => {
        fetchMandates();
    }, []);

    const fetchMandates = async () => {
        setLoading(true);
        try {
            const response = await MandatesBoardService.listMandatesApiMandatesGet();
            if (response.code === 200) {
                setMandates(response.data);
            } else {
                setError(response.message || 'Erreur lors du chargement des mandats');
            }
        } catch (err) {
            setError('Erreur lors du chargement des mandats');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenMandateDialog = () => {
        setMandateFormData({
            name: `Bureau ${mandates.length + 1}`,
            start_year: new Date().getFullYear(),
            end_year: new Date().getFullYear() + 1,
            is_active: true,
            slogan: '',
            group_photo_url: ''
        });
        setOpenMandateDialog(true);
    };

    const handleCreateMandate = async () => {
        setMandateSubmitting(true);
        setError('');
        try {
            const response = await MandatesBoardService.createMandateApiMandatesPost(mandateFormData);
            if (response.code === 200 || response.code === 201) {
                notify('Mandat créé avec succès !', 'success');
                fetchMandates();
                setOpenMandateDialog(false);
            } else {
                const errorMsg = response.message || 'Erreur lors de la création du mandat';
                setError(errorMsg);
                notify(errorMsg, 'error');
            }
        } catch (err) {
            console.error('Create mandate error:', err);
            const errorMsg = 'Erreur lors de la création du mandat';
            setError(errorMsg);
            notify(errorMsg, 'error');
        } finally {
            setMandateSubmitting(false);
        }
    };

    const handleOpenMemberDialog = (mandateId) => {
        setSelectedMandateId(mandateId);
        setMemberFormData({
            first_name: '',
            last_name: '',
            position: '',
            bio: '',
            linkedin_url: '',
            order: mandates.find(m => m.id === mandateId)?.members?.length || 0
        });
        setMemberPreview('');
        setMemberFile(null);
        setOpenMemberDialog(true);
    };

    const handleMemberImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setMemberFile(file);
            setMemberPreview(URL.createObjectURL(file));
        }
    };

    const handleAddMember = async () => {
        setMemberSubmitting(true);
        setError('');
        try {
            let photoUrl = '';
            if (memberFile) {
                try {
                    photoUrl = await uploadImage(memberFile);
                } catch (uploadErr) {
                    console.error('Image upload failed:', uploadErr);
                    notify('Échec du téléchargement de l\'image, mais le membre sera enregistré sans photo.', 'warning');
                }
            }

            const payload = {
                ...memberFormData,
                mandate_id: selectedMandateId,
                photo_url: photoUrl
            };

            const response = await MandatesBoardService.addMemberApiMandatesIdMembersPost(selectedMandateId, payload);
            if (response.code === 200 || response.code === 201) {
                notify('Membre ajouté avec succès !', 'success');
                fetchMandates();
                setOpenMemberDialog(false);
            } else {
                const errorMsg = response.message || 'Erreur lors de l\'ajout du membre';
                setError(errorMsg);
                notify(errorMsg, 'error');
            }
        } catch (err) {
            console.error('Add member error:', err);
            const errorMsg = 'Erreur lors de l\'ajout du membre';
            setError(errorMsg);
            notify(errorMsg, 'error');
        } finally {
            setMemberSubmitting(false);
        }
    };

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -1, mb: 0.5 }}>
                        Gestion du Bureau
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Gérez les mandats et les membres élus
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Tooltip title="Actualiser">
                        <IconButton
                            onClick={fetchMandates}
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
                        color="primary"
                        startIcon={<GroupsIcon />}
                        onClick={handleOpenMandateDialog}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                        }}
                    >
                        Nouveau Mandat
                    </Button>
                </Box>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                    <CircularProgress />
                </Box>
            ) : mandates.length === 0 ? (
                <Paper sx={{ p: 10, textAlign: 'center', borderRadius: 4, bgcolor: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                    <GroupsIcon sx={{ fontSize: 80, color: alpha(theme.palette.text.secondary, 0.1), mb: 2 }} />
                    <Typography color="text.secondary" sx={{ fontWeight: 600 }}>Aucun mandat enregistré</Typography>
                </Paper>
            ) : (
                mandates.map((mandate) => (
                    <Accordion
                        key={mandate.id}
                        sx={{
                            mb: 2,
                            borderRadius: '12px !important',
                            overflow: 'hidden',
                            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                            border: '1px solid rgba(0,0,0,0.03)',
                            '&:before': { display: 'none' }
                        }}
                    >
                        <AccordionSummary expandIcon={<ExpandMore />} sx={{ px: 3, py: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                                <Typography variant="h6" sx={{ fontWeight: 800 }}>{mandate.name}</Typography>
                                <Chip
                                    label={`${mandate.start_year} - ${mandate.end_year}`}
                                    size="small"
                                    variant="outlined"
                                    sx={{ borderRadius: 1.5, fontWeight: 700 }}
                                />
                                {mandate.is_active && <Chip label="Actif" color="success" size="small" sx={{ borderRadius: 1.5, fontWeight: 700 }} />}
                                <Box sx={{ ml: 'auto', mr: 2 }}>
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        startIcon={<PersonAdd />}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleOpenMemberDialog(mandate.id);
                                        }}
                                        sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                                    >
                                        Ajouter un membre
                                    </Button>
                                </Box>
                            </Box>
                        </AccordionSummary>
                        <AccordionDetails sx={{ bgcolor: alpha(theme.palette.primary.main, 0.01), p: 4 }}>
                            {mandate.members && mandate.members.length > 0 ? (
                                <Grid container spacing={3}>
                                    {mandate.members.map((member) => (
                                        <Grid item xs={12} sm={6} md={4} lg={3} key={member.id}>
                                            <Paper
                                                elevation={0}
                                                sx={{
                                                    p: 2.5,
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                    textAlign: 'center',
                                                    gap: 2,
                                                    borderRadius: 3,
                                                    border: '1px solid rgba(0,0,0,0.05)',
                                                    transition: 'all 0.3s',
                                                    '&:hover': {
                                                        transform: 'translateY(-4px)',
                                                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                        borderColor: theme.palette.primary.main
                                                    }
                                                }}
                                            >
                                                <Avatar
                                                    src={member.photo_url}
                                                    sx={{ width: 80, height: 80, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                                />
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                                                        {member.first_name} {member.last_name}
                                                    </Typography>
                                                    <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700, display: 'block', mt: 0.5, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                                        {member.position}
                                                    </Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', gap: 1 }}>
                                                    {member.linkedin_url && (
                                                        <Tooltip title="LinkedIn">
                                                            <IconButton component="a" href={member.linkedin_url} target="_blank" size="small" color="primary">
                                                                <LinkedIn fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    )}
                                                    <Tooltip title="Modifier">
                                                        <IconButton size="small" sx={{ color: 'text.secondary' }}>
                                                            <Edit fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Box>
                                            </Paper>
                                        </Grid>
                                    ))}
                                </Grid>
                            ) : (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <Typography variant="body2" color="text.secondary">Aucun membre enregistré pour ce mandat</Typography>
                                </Box>
                            )}
                        </AccordionDetails>
                    </Accordion>
                ))
            )}

            {/* Mandate Dialog */}
            <Dialog open={openMandateDialog} onClose={() => setOpenMandateDialog(false)} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ fontWeight: 800 }}>Créer un nouveau mandat</DialogTitle>
                <DialogContent dividers sx={{ bgcolor: alpha(theme.palette.primary.main, 0.01) }}>
                    <TextField
                        fullWidth
                        label="Nom du mandat"
                        margin="dense"
                        placeholder="Ex: Mandat 2026-2027"
                        value={mandateFormData.name}
                        onChange={(e) => setMandateFormData({ ...mandateFormData, name: e.target.value })}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                    />
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Année de début"
                                type="number"
                                value={mandateFormData.start_year}
                                onChange={(e) => setMandateFormData({ ...mandateFormData, start_year: parseInt(e.target.value) })}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Année de fin"
                                type="number"
                                value={mandateFormData.end_year}
                                onChange={(e) => setMandateFormData({ ...mandateFormData, end_year: parseInt(e.target.value) })}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                            />
                        </Grid>
                    </Grid>
                    <TextField
                        fullWidth
                        label="Slogan"
                        margin="dense"
                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                        value={mandateFormData.slogan}
                        onChange={(e) => setMandateFormData({ ...mandateFormData, slogan: e.target.value })}
                    />
                </DialogContent>
                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={() => setOpenMandateDialog(false)} sx={{ textTransform: 'none', fontWeight: 600 }}>Annuler</Button>
                    <Button variant="contained" onClick={handleCreateMandate} disabled={mandateSubmitting || !mandateFormData.name} sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none' }}>
                        {mandateSubmitting ? <CircularProgress size={24} /> : 'Créer le mandat'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Member Dialog */}
            <Dialog open={openMemberDialog} onClose={() => setOpenMemberDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle sx={{ fontWeight: 800 }}>Ajouter un membre</DialogTitle>
                <DialogContent dividers sx={{ bgcolor: alpha(theme.palette.primary.main, 0.01) }}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={7}>
                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        label="Prénom"
                                        margin="dense"
                                        required
                                        value={memberFormData.first_name}
                                        onChange={(e) => setMemberFormData({ ...memberFormData, first_name: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        label="Nom"
                                        margin="dense"
                                        required
                                        value={memberFormData.last_name}
                                        onChange={(e) => setMemberFormData({ ...memberFormData, last_name: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    />
                                </Grid>
                            </Grid>
                            <TextField
                                fullWidth
                                label="Rôle / Poste"
                                margin="dense"
                                required
                                placeholder="Ex: Président, Secrétaire..."
                                sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                value={memberFormData.position}
                                onChange={(e) => setMemberFormData({ ...memberFormData, position: e.target.value })}
                            />
                            <TextField
                                fullWidth
                                label="Lien LinkedIn"
                                margin="dense"
                                sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                value={memberFormData.linkedin_url}
                                onChange={(e) => setMemberFormData({ ...memberFormData, linkedin_url: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={5}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Avatar
                                    src={memberPreview}
                                    sx={{ width: 140, height: 140, mx: 'auto', mb: 2, border: `4px solid white`, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <input
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    id="image-member-upload"
                                    type="file"
                                    onChange={handleMemberImageChange}
                                />
                                <label htmlFor="image-member-upload">
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        component="span"
                                        startIcon={<CloudUpload />}
                                        sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                                    >
                                        Choisir une photo
                                    </Button>
                                </label>
                            </Box>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={() => setOpenMemberDialog(false)} sx={{ textTransform: 'none', fontWeight: 600 }}>Annuler</Button>
                    <Button variant="contained" onClick={handleAddMember} disabled={memberSubmitting || !memberFormData.first_name || !memberFormData.last_name || !memberFormData.position} sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none' }}>
                        {memberSubmitting ? <CircularProgress size={24} /> : 'Ajouter le membre'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
