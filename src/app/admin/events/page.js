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
    Event as EventIcon,
    LocationOn,
    CalendarToday
} from '@mui/icons-material';
import { EventsService } from '@/lib/services/EventsService';
import { uploadImage } from '@/lib/services/cloudinary';
import { useNotification } from '@/context/NotificationContext';

const EVENT_TYPES = ['Hackathon', 'Workshop', 'Conférence', 'Compétition', 'Autre'];

export default function EventsManagement() {
    const theme = useTheme();
    const { notify } = useNotification();
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [editEvent, setEditEvent] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        start_date: '',
        end_date: '',
        location: '',
        type: 'Workshop',
        registration_link: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    useEffect(() => {
        const filtered = events.filter(e =>
            e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            e.location?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredEvents(filtered);
    }, [events, searchTerm]);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await EventsService.listEventsApiEventsGet();
            if (response.code === 200) {
                setEvents(response.data);
            } else {
                setError(response.message || 'Erreur lors du chargement des événements');
            }
        } catch (err) {
            setError('Erreur lors du chargement des événements');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenDialog = (event = null) => {
        if (event) {
            setEditEvent(event);
            setFormData({
                title: event.title,
                description: event.description,
                start_date: event.start_date.substring(0, 16),
                end_date: event.end_date ? event.end_date.substring(0, 16) : '',
                location: event.location,
                type: event.type,
                registration_link: event.registration_link || ''
            });
            setImagePreview(event.image_url || '');
        } else {
            setEditEvent(null);
            setFormData({
                title: '',
                description: '',
                start_date: '',
                end_date: '',
                location: '',
                type: 'Workshop',
                registration_link: ''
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
            let finalImageUrl = editEvent?.image_url || null;
            if (imageFile) {
                try {
                    finalImageUrl = await uploadImage(imageFile);
                } catch (uploadErr) {
                    console.error('Image upload failed:', uploadErr);
                    notify('Échec du téléchargement de l\'image, mais l\'événement sera enregistré sans image.', 'warning');
                }
            }

            const payload = {
                ...formData,
                image_url: finalImageUrl
            };

            let response;
            if (editEvent) {
                response = await EventsService.updateEventApiEventsIdPatch(editEvent.id, payload);
            } else {
                response = await EventsService.createEventApiEventsPost(payload);
            }

            if (response.code === 200 || response.code === 201) {
                notify(editEvent ? 'Événement mis à jour avec succès !' : 'Événement créé avec succès !', 'success');
                fetchEvents();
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
        if (window.confirm('Voulez-vous vraiment supprimer cet événement ?')) {
            try {
                const response = await EventsService.deleteEventApiEventsIdDelete(id);
                if (response.code === 200) {
                    notify('Événement supprimé avec succès !', 'success');
                    fetchEvents();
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
                        Gestion des Événements
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Hackathons, ateliers et conférences
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Tooltip title="Actualiser">
                        <IconButton
                            onClick={fetchEvents}
                            disabled={loading}
                            sx={{
                                bgcolor: 'white',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                '&:hover': { bgcolor: alpha(theme.palette.info.main, 0.05) }
                            }}
                        >
                            <Refresh />
                        </IconButton>
                    </Tooltip>
                    <Button
                        variant="contained"
                        color="info"
                        startIcon={<Add />}
                        onClick={() => handleOpenDialog()}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            boxShadow: `0 4px 12px ${alpha(theme.palette.info.main, 0.3)}`,
                        }}
                    >
                        Nouvel Événement
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 2, mb: 3, borderRadius: 2, bgcolor: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Rechercher un événement..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search fontSize="small" />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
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
                    <TableHead sx={{ bgcolor: alpha(theme.palette.info.main, 0.05) }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 800 }}>Image</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Titre</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Date</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Lieu</TableCell>
                            <TableCell sx={{ fontWeight: 800 }}>Type</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 800 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                                    <CircularProgress color="info" />
                                </TableCell>
                            </TableRow>
                        ) : filteredEvents.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                                    <EventIcon sx={{ fontSize: 64, color: alpha(theme.palette.text.secondary, 0.2), mb: 2 }} />
                                    <Typography color="text.secondary" sx={{ fontWeight: 600 }}>Aucun événement trouvé</Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredEvents.map((event) => (
                                <TableRow key={event.id} hover sx={{ transition: 'all 0.2s', '&:hover': { bgcolor: alpha(theme.palette.info.main, 0.02) } }}>
                                    <TableCell>
                                        <Avatar
                                            variant="rounded"
                                            src={event.image_url}
                                            sx={{ width: 56, height: 56, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                                        >
                                            <EventIcon />
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{event.title}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                                            <Typography variant="body2">{new Date(event.start_date).toLocaleDateString()}</Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <LocationOn sx={{ fontSize: 14, color: 'text.secondary' }} />
                                            <Typography variant="body2">{event.location}</Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={event.type}
                                            size="small"
                                            variant="outlined"
                                            color="primary"
                                            sx={{ borderRadius: 1.5, fontWeight: 600 }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Tooltip title="Modifier">
                                            <IconButton size="small" color="info" onClick={() => handleOpenDialog(event)}>
                                                <Edit fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Supprimer">
                                            <IconButton size="small" color="error" onClick={() => handleDelete(event.id)} sx={{ ml: 1 }}>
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
                    {editEvent ? 'Modifier l\'événement' : 'Créer un nouvel événement'}
                </DialogTitle>
                <DialogContent dividers sx={{ bgcolor: alpha(theme.palette.info.main, 0.01) }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
                        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 58.333%' } }}>
                            <TextField
                                fullWidth
                                label="Titre de l'événement"
                                required
                                margin="dense"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                            />
                            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                                <Box sx={{ flex: '1 1 50%' }}>
                                    <TextField
                                        fullWidth
                                        label="Date de début"
                                        type="datetime-local"
                                        required
                                        InputLabelProps={{ shrink: true }}
                                        value={formData.start_date}
                                        onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    />
                                </Box>
                                <Box sx={{ flex: '1 1 50%' }}>
                                    <TextField
                                        fullWidth
                                        label="Date de fin"
                                        type="datetime-local"
                                        InputLabelProps={{ shrink: true }}
                                        value={formData.end_date}
                                        onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    />
                                </Box>
                            </Box>
                            <TextField
                                fullWidth
                                label="Lieu"
                                required
                                margin="dense"
                                sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                                <Box sx={{ flex: '1 1 50%' }}>
                                    <TextField
                                        select
                                        fullWidth
                                        label="Type"
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    >
                                        {EVENT_TYPES.map((type) => (
                                            <MenuItem key={type} value={type}>{type}</MenuItem>
                                        ))}
                                    </TextField>
                                </Box>
                                <Box sx={{ flex: '1 1 50%' }}>
                                    <TextField
                                        fullWidth
                                        label="Lien d'inscription"
                                        value={formData.registration_link}
                                        onChange={(e) => setFormData({ ...formData, registration_link: e.target.value })}
                                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'white' } }}
                                    />
                                </Box>
                            </Box>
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
                                        bgcolor: alpha(theme.palette.info.main, 0.02),
                                        border: `2px dashed ${alpha(theme.palette.info.main, 0.2)}`,
                                        borderRadius: 2,
                                    }}
                                >
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <Box sx={{ textAlign: 'center', p: 3 }}>
                                            <CloudUpload sx={{ fontSize: 48, color: alpha(theme.palette.info.main, 0.3), mb: 1 }} />
                                            <Typography variant="body2" color="text.secondary">Aperçu de l'image</Typography>
                                        </Box>
                                    )}
                                </Paper>
                                <input
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    id="image-event-upload"
                                    type="file"
                                    onChange={handleImageChange}
                                />
                                <label htmlFor="image-event-upload">
                                    <Button
                                        variant="outlined"
                                        color="info"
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
                        color="info"
                        onClick={handleSubmit}
                        disabled={submitting || !formData.title || !formData.description || !formData.start_date || !formData.location}
                        sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2, px: 3 }}
                    >
                        {submitting ? <CircularProgress size={24} color="inherit" /> : 'Enregistrer'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
