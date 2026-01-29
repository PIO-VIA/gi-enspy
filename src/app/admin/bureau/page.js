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
    useTheme,
    DialogContentText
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

    // Edit states
    const [isEditingMandate, setIsEditingMandate] = useState(false);
    const [editingMandateId, setEditingMandateId] = useState(null);
    const [isEditingMember, setIsEditingMember] = useState(false);
    const [editingMemberId, setEditingMemberId] = useState(null);

    // Delete Confirmation
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null); // { type: 'member', id, name }

    useEffect(() => {
        fetchMandates();
    }, []);

    const fetchMandates = async () => {
        setLoading(true);
        try {
            const response = await MandatesBoardService.listMandatesApiMandatesGet();
            if (response.code === 200) {
                const mandatesData = response.data || [];
                // Fetch members for each mandate
                const mandatesWithMembers = await Promise.all(
                    mandatesData.map(async (mandate) => {
                        try {
                            const membersRes = await MandatesBoardService.listMandateMembersApiMandatesIdMembersGet(mandate.id);
                            return { ...mandate, members: membersRes.data || [] };
                        } catch (mErr) {
                            console.error(`Error fetching members for mandate ${mandate.id}:`, mErr);
                            return { ...mandate, members: [] };
                        }
                    })
                );
                setMandates(mandatesWithMembers);
            } else {
                setError(response.message || 'Erreur lors du chargement des mandats');
            }
        } catch (err) {
            setError('Erreur lors du chargement des mandats');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenMandateDialog = (mandate = null) => {
        if (mandate) {
            setMandateFormData({
                name: mandate.name,
                start_year: mandate.start_year,
                end_year: mandate.end_year,
                is_active: mandate.is_active,
                slogan: mandate.slogan || '',
                group_photo_url: mandate.group_photo_url || ''
            });
            setIsEditingMandate(true);
            setEditingMandateId(mandate.id);
        } else {
            setMandateFormData({
                name: `Bureau ${mandates.length + 1}`,
                start_year: new Date().getFullYear(),
                end_year: new Date().getFullYear() + 1,
                is_active: true,
                slogan: '',
                group_photo_url: ''
            });
            setIsEditingMandate(false);
            setEditingMandateId(null);
        }
        setOpenMandateDialog(true);
    };

    const handleSaveMandate = async () => {
        setMandateSubmitting(true);
        setError('');
        try {
            let response;
            if (isEditingMandate) {
                response = await MandatesBoardService.updateMandateApiMandatesIdPatch(editingMandateId, mandateFormData);
            } else {
                response = await MandatesBoardService.createMandateApiMandatesPost(mandateFormData);
            }

            if (response.code === 200 || response.code === 201) {
                notify(isEditingMandate ? 'Mandat mis à jour !' : 'Mandat créé avec succès !', 'success');
                fetchMandates();
                setOpenMandateDialog(false);
            } else {
                const errorMsg = response.message || 'Erreur lors de l\'enregistrement du mandat';
                setError(errorMsg);
                notify(errorMsg, 'error');
            }
        } catch (err) {
            console.error('Save mandate error:', err);
            const errorMsg = 'Erreur lors de l\'enregistrement du mandat';
            setError(errorMsg);
            notify(errorMsg, 'error');
        } finally {
            setMandateSubmitting(false);
        }
    };

    const handleOpenMemberDialog = (mandateId, member = null) => {
        setSelectedMandateId(mandateId);
        if (member) {
            setMemberFormData({
                first_name: member.first_name,
                last_name: member.last_name,
                position: member.position,
                bio: member.bio || '',
                linkedin_url: member.linkedin_url || '',
                order: member.order || 0
            });
            setMemberPreview(member.photo_url || '');
            setIsEditingMember(true);
            setEditingMemberId(member.id);
        } else {
            setMemberFormData({
                first_name: '',
                last_name: '',
                position: '',
                bio: '',
                linkedin_url: '',
                order: mandates.find(m => m.id === mandateId)?.members?.length || 0
            });
            setMemberPreview('');
            setIsEditingMember(false);
            setEditingMemberId(null);
        }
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

    const handleSaveMember = async () => {
        setMemberSubmitting(true);
        setError('');
        try {
            let photoUrl = memberPreview;
            if (memberFile) {
                try {
                    photoUrl = await uploadImage(memberFile);
                } catch (uploadErr) {
                    console.error('Image upload failed:', uploadErr);
                    notify('Échec du téléchargement de l\'image, mais le membre sera enregistré avec l\'ancienne photo ou sans photo.', 'warning');
                }
            }

            let response;
            if (isEditingMember) {
                const payload = {
                    ...memberFormData,
                    photo_url: photoUrl
                };
                response = await MandatesBoardService.updateMemberApiMandatesMembersMemberIdPatch(editingMemberId, payload);
            } else {
                const payload = {
                    ...memberFormData,
                    mandate_id: selectedMandateId,
                    photo_url: photoUrl
                };
                response = await MandatesBoardService.addMemberApiMandatesIdMembersPost(selectedMandateId, payload);
            }

            if (response.code === 200 || response.code === 201) {
                notify(isEditingMember ? 'Membre mis à jour !' : 'Membre ajouté avec succès !', 'success');
                fetchMandates();
                setOpenMemberDialog(false);
            } else {
                const errorMsg = response.message || 'Erreur lors de l\'enregistrement du membre';
                setError(errorMsg);
                notify(errorMsg, 'error');
            }
        } catch (err) {
            console.error('Save member error:', err);
            const errorMsg = 'Erreur lors de l\'enregistrement du membre';
            setError(errorMsg);
            notify(errorMsg, 'error');
        } finally {
            setMemberSubmitting(false);
        }
    };

    const handleDeleteClick = (type, id, name) => {
        setItemToDelete({ type, id, name });
        setDeleteConfirmOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            if (itemToDelete.type === 'member') {
                const response = await MandatesBoardService.deleteMemberApiMandatesMembersMemberIdDelete(itemToDelete.id);
                if (response.code === 200) {
                    notify('Membre supprimé !', 'success');
                    fetchMandates();
                } else {
                    notify(response.message || 'Erreur lors de la suppression', 'error');
                }
            }
        } catch (err) {
            notify('Erreur lors de la suppression', 'error');
        } finally {
            setDeleteConfirmOpen(false);
            setItemToDelete(null);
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
                        startIcon={<Add />}
                        onClick={() => handleOpenMandateDialog()}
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
                                <Box sx={{ ml: 'auto', mr: 2, display: 'flex', gap: 1 }}>
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        color="inherit"
                                        startIcon={<Edit />}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleOpenMandateDialog(mandate);
                                        }}
                                        sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                                    >
                                        Gérer
                                    </Button>
                                    <Button
                                        variant="contained"
                                        size="small"
                                        startIcon={<PersonAdd />}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleOpenMemberDialog(mandate.id);
                                        }}
                                        sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                                    >
                                        Nouveau membre
                                    </Button>
                                </Box>
                            </Box>
                        </AccordionSummary>
                        <AccordionDetails sx={{ bgcolor: alpha(theme.palette.primary.main, 0.01), p: 4 }}>
                            {mandate.members && mandate.members.length > 0 ? (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                                    {[...mandate.members].sort((a, b) => (a.order || 0) - (b.order || 0)).map((member) => (
                                        <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(33.333% - 20px)', lg: '1 1 calc(25% - 22.5px)' } }} key={member.id}>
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
                                                        <IconButton
                                                            size="small"
                                                            sx={{ color: 'text.secondary' }}
                                                            onClick={() => handleOpenMemberDialog(mandate.id, member)}
                                                        >
                                                            <Edit fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Supprimer">
                                                        <IconButton
                                                            size="small"
                                                            sx={{ color: 'error.main' }}
                                                            onClick={() => handleDeleteClick('member', member.id, `${member.first_name} ${member.last_name}`)}
                                                        >
                                                            <Delete fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Box>
                                            </Paper>
                                        </Box>
                                    ))}
                                </Box>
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
                <DialogTitle sx={{ fontWeight: 800 }}>
                    {isEditingMandate ? `Modifier ${mandateFormData.name}` : 'Créer un nouveau mandat'}
                </DialogTitle>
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
                    <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                        <Box sx={{ flex: '1 1 50%' }}>
                            <TextField
                                fullWidth
                                label="Année de début"
                                type="number"
                                value={mandateFormData.start_year}
                                onChange={(e) => setMandateFormData({ ...mandateFormData, start_year: parseInt(e.target.value) })}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                            />
                        </Box>
                        <Box sx={{ flex: '1 1 50%' }}>
                            <TextField
                                fullWidth
                                label="Année de fin"
                                type="number"
                                value={mandateFormData.end_year}
                                onChange={(e) => setMandateFormData({ ...mandateFormData, end_year: parseInt(e.target.value) })}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                            />
                        </Box>
                    </Box>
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
                    <Button
                        variant="contained"
                        onClick={handleSaveMandate}
                        disabled={mandateSubmitting || !mandateFormData.name}
                        sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none' }}
                    >
                        {mandateSubmitting ? <CircularProgress size={24} /> : (isEditingMandate ? 'Enregistrer' : 'Créer le mandat')}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Member Dialog */}
            <Dialog open={openMemberDialog} onClose={() => setOpenMemberDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle sx={{ fontWeight: 800 }}>
                    {isEditingMember ? `Modifier ${memberFormData.first_name}` : 'Ajouter un membre'}
                </DialogTitle>
                <DialogContent dividers sx={{ bgcolor: alpha(theme.palette.primary.main, 0.01) }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3 }}>
                        <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 58.333%' } }}>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Box sx={{ flex: '1 1 50%' }}>
                                    <TextField
                                        fullWidth
                                        label="Prénom"
                                        margin="dense"
                                        required
                                        value={memberFormData.first_name}
                                        onChange={(e) => setMemberFormData({ ...memberFormData, first_name: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    />
                                </Box>
                                <Box sx={{ flex: '1 1 50%' }}>
                                    <TextField
                                        fullWidth
                                        label="Nom"
                                        margin="dense"
                                        required
                                        value={memberFormData.last_name}
                                        onChange={(e) => setMemberFormData({ ...memberFormData, last_name: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    />
                                </Box>
                            </Box>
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
                            <TextField
                                fullWidth
                                label="Ordre d'affichage"
                                type="number"
                                margin="dense"
                                sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                value={memberFormData.order}
                                onChange={(e) => setMemberFormData({ ...memberFormData, order: parseInt(e.target.value) || 0 })}
                                helperText="Plus petit = en premier"
                            />
                        </Box>
                        <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 41.666%' } }}>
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
                                        {memberPreview ? 'Changer la photo' : 'Choisir une photo'}
                                    </Button>
                                </label>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ mt: 2 }}>
                        <TextField
                            fullWidth
                            label="Biographie / Description"
                            multiline
                            rows={3}
                            margin="dense"
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                            value={memberFormData.bio}
                            onChange={(e) => setMemberFormData({ ...memberFormData, bio: e.target.value })}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={() => setOpenMemberDialog(false)} sx={{ textTransform: 'none', fontWeight: 600 }}>Annuler</Button>
                    <Button
                        variant="contained"
                        onClick={handleSaveMember}
                        disabled={memberSubmitting || !memberFormData.first_name || !memberFormData.last_name || !memberFormData.position}
                        sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none' }}
                    >
                        {memberSubmitting ? <CircularProgress size={24} /> : (isEditingMember ? 'Enregistrer' : 'Ajouter le membre')}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
                <DialogTitle sx={{ fontWeight: 800, color: 'error.main' }}>Confirmer la suppression</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Êtes-vous sûr de vouloir supprimer le membre <strong>{itemToDelete?.name}</strong> ? Cette action est irréversible.
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ p: 2, px: 3 }}>
                    <Button onClick={() => setDeleteConfirmOpen(false)} sx={{ textTransform: 'none', fontWeight: 600 }}>Annuler</Button>
                    <Button onClick={handleConfirmDelete} color="error" variant="contained" sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}>
                        Supprimer
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
