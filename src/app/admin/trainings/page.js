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
    Chip,
    CircularProgress,
    Alert,
    Avatar,
    InputAdornment,
    alpha,
    useTheme,
    Tooltip
} from '@mui/material';
import {
    Add,
    Edit,
    Delete,
    CloudUpload,
    Refresh,
    Search,
    School as SchoolIcon
} from '@mui/icons-material';
import { TrainingsService } from '@/lib/services/TrainingsService';
import { uploadImage } from '@/lib/services/cloudinary';
import { useNotification } from '@/context/NotificationContext';

export default function TrainingsManagement() {
    const theme = useTheme();
    const { notify } = useNotification();
    const [trainings, setTrainings] = useState([]);
    const [filteredTrainings, setFilteredTrainings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [editTraining, setEditTraining] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        instructor: '',
        duration: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => {
        fetchTrainings();
    }, []);

    useEffect(() => {
        const filtered = trainings.filter(t =>
            t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            t.instructor?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredTrainings(filtered);
    }, [trainings, searchTerm]);

    const fetchTrainings = async () => {
        setLoading(true);
        try {
            const response = await TrainingsService.listFormationsApiFormationsGet();
            if (response.code === 200) {
                setTrainings(response.data);
            } else {
                setError(response.message || 'Erreur lors du chargement des formations');
            }
        } catch (err) {
            setError('Erreur lors du chargement des formations');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenDialog = (training = null) => {
        if (training) {
            setEditTraining(training);
            setFormData({
                title: training.title,
                description: training.description,
                instructor: training.instructor || '',
                duration: training.duration || ''
            });
            setImagePreview(training.image_url || '');
        } else {
            setEditTraining(null);
            setFormData({
                title: '',
                description: '',
                instructor: '',
                duration: ''
            });
            setImagePreview('');
        }
        setImageFile(null);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            let finalImageUrl = editTraining?.image_url || null;
            if (imageFile) {
                try {
                    finalImageUrl = await uploadImage(imageFile);
                } catch (uploadErr) {
                    console.error('Image upload failed:', uploadErr);
                    notify('Échec du téléchargement de l\'image, mais la formation sera enregistrée sans image.', 'warning');
                }
            }

            const payload = {
                ...formData,
                image_url: finalImageUrl
            };

            let response;
            if (editTraining) {
                response = await TrainingsService.updateFormationApiFormationsIdPatch(editTraining.id, payload);
            } else {
                response = await TrainingsService.createFormationApiFormationsPost(payload);
            }

            if (response.code === 200 || response.code === 201) {
                notify(editTraining ? 'Formation mise à jour avec succès !' : 'Formation créée avec succès !', 'success');
                fetchTrainings();
                handleCloseDialog();
            } else {
                const errorMsg = response.message || 'Erreur lors de l\'enregistrement';
                setError(errorMsg);
                notify(errorMsg, 'error');
            }
        } catch (err) {
            console.error('Submit error:', err);
            const errorMsg = 'Une erreur inattendue est survenue lors de l\'enregistrement.';
            setError(errorMsg);
            notify(errorMsg, 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Voulez-vous vraiment supprimer cette formation ?')) {
            try {
                const response = await TrainingsService.deleteFormationApiFormationsIdDelete(id);
                if (response.code === 200) {
                    notify('Formation supprimée avec succès !', 'success');
                    fetchTrainings();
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

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -1, mb: 0.5 }}>
                        Gestion des Formations
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Organisez les sessions d'apprentissage
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Tooltip title="Actualiser">
                        <IconButton
                            onClick={fetchTrainings}
                            disabled={loading}
                            sx={{
                                bgcolor: 'white',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                '&:hover': { bgcolor: alpha(theme.palette.secondary.main, 0.05) }
                            }}
                        >
                            <Refresh />
                        </IconButton>
                    </Tooltip>
                    <Button
                        variant="contained"
                        color="secondary"
                        startIcon={<Add />}
                        onClick={() => handleOpenDialog()}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            boxShadow: `0 4px 12px ${alpha(theme.palette.secondary.main, 0.3)}`,
                        }}
                    >
                        Nouvelle Formation
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 2, mb: 3, borderRadius: 2, bgcolor: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Rechercher une formation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search fontSize="small" />
                            </InputAdornment>
                        ),
                    }}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                        }
                    }}
                />
            </Paper>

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
                    <TableHead sx={{ bgcolor: alpha(theme.palette.secondary.main, 0.05) }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 800 }}>Image</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Titre</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Instructeur</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Durée</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 800 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                                    <CircularProgress color="secondary" />
                                </TableCell>
                            </TableRow>
                        ) : filteredTrainings.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                                    <SchoolIcon sx={{ fontSize: 64, color: alpha(theme.palette.text.secondary, 0.2), mb: 2 }} />
                                    <Typography color="text.secondary" sx={{ fontWeight: 600 }}>Aucune formation trouvée</Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredTrainings.map((training) => (
                                <TableRow key={training.id} hover sx={{ transition: 'all 0.2s', '&:hover': { bgcolor: alpha(theme.palette.secondary.main, 0.02) } }}>
                                    <TableCell>
                                        <Avatar
                                            variant="rounded"
                                            src={training.image_url}
                                            sx={{ width: 56, height: 56, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                                        >
                                            <SchoolIcon />
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{training.title}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2">{training.instructor || 'N/A'}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={training.duration || 'N/A'}
                                            size="small"
                                            variant="outlined"
                                            sx={{ borderRadius: 1.5, fontWeight: 600 }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Tooltip title="Modifier">
                                            <IconButton size="small" color="secondary" onClick={() => handleOpenDialog(training)}>
                                                <Edit fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Supprimer">
                                            <IconButton size="small" color="error" onClick={() => handleDelete(training.id)} sx={{ ml: 1 }}>
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle sx={{ fontWeight: 800 }}>
                    {editTraining ? 'Modifier la formation' : 'Créer une nouvelle formation'}
                </DialogTitle>
                <DialogContent dividers sx={{ bgcolor: alpha(theme.palette.secondary.main, 0.01) }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
                        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 58.333%' } }}>
                            <TextField
                                fullWidth
                                label="Titre de la formation"
                                required
                                margin="dense"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                            />
                            <TextField
                                fullWidth
                                label="Instructeur"
                                margin="dense"
                                sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                value={formData.instructor}
                                onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                            />
                            <TextField
                                fullWidth
                                label="Durée"
                                placeholder="Ex: 8 semaines, 2 jours"
                                margin="dense"
                                sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                value={formData.duration}
                                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            />
                        </Box>
                        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 41.666%' } }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Paper
                                    variant="outlined"
                                    sx={{
                                        height: 200,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        mb: 2,
                                        overflow: 'hidden',
                                        bgcolor: alpha(theme.palette.secondary.main, 0.02),
                                        border: `2px dashed ${alpha(theme.palette.secondary.main, 0.2)}`,
                                        borderRadius: 2,
                                    }}
                                >
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <Box sx={{ textAlign: 'center', p: 3 }}>
                                            <CloudUpload sx={{ fontSize: 48, color: alpha(theme.palette.secondary.main, 0.3), mb: 1 }} />
                                            <Typography variant="body2" color="text.secondary">Aperçu de l'image</Typography>
                                        </Box>
                                    )}
                                </Paper>
                                <input
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    id="image-training-upload"
                                    type="file"
                                    onChange={handleImageChange}
                                />
                                <label htmlFor="image-training-upload">
                                    <Button
                                        variant="outlined"
                                        color="secondary"
                                        component="span"
                                        startIcon={<CloudUpload />}
                                        fullWidth
                                        sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                                    >
                                        Télécharger l'image
                                    </Button>
                                </label>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ mt: 3 }}>
                        <TextField
                            fullWidth
                            label="Description"
                            multiline
                            rows={4}
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={handleCloseDialog} sx={{ textTransform: 'none', fontWeight: 600 }}>Annuler</Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        onClick={handleSubmit}
                        disabled={submitting || !formData.title || !formData.description}
                        sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2, px: 3 }}
                    >
                        {submitting ? <CircularProgress size={24} color="inherit" /> : 'Enregistrer'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
