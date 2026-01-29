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
  Tooltip,
  Badge
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  CloudUpload,
  Refresh,
  Search,
  FilterList,
  Code as CodeIcon
} from '@mui/icons-material';
import { ProjectsService } from '@/lib/services/ProjectsService';
import { uploadImage } from '@/lib/services/cloudinary';
import { useNotification } from '@/context/NotificationContext';

const CATEGORIES = ['Web', 'Mobile', 'IA', 'IoT', 'Autre'];
const STATUSES = ['Terminé', 'En cours', 'Prototype'];

export default function ProjectsManagement() {
  const theme = useTheme();
  const { notify } = useNotification();
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Tous');
  const [statusFilter, setStatusFilter] = useState('Tous');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web',
    status: 'En cours',
    technologies: '',
    link: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, searchTerm, categoryFilter, statusFilter]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await ProjectsService.listProjectsApiProjectsGet();
      if (response.code === 200) {
        setProjects(response.data);
      } else {
        setError(response.message || 'Erreur lors du chargement des projets');
      }
    } catch (err) {
      setError('Erreur lors du chargement des projets');
    } finally {
      setLoading(false);
    }
  };

  const filterProjects = () => {
    let filtered = [...projects];

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== 'Tous') {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }

    if (statusFilter !== 'Tous') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    setFilteredProjects(filtered);
  };

  const handleOpenDialog = (project = null) => {
    if (project) {
      setEditProject(project);
      setFormData({
        title: project.title,
        description: project.description,
        category: project.category,
        status: project.status,
        technologies: project.technologies || '',
        link: project.link || ''
      });
      setImagePreview(project.image_url || '');
    } else {
      setEditProject(null);
      setFormData({
        title: '',
        description: '',
        category: 'Web',
        status: 'En cours',
        technologies: '',
        link: ''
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
      let finalImageUrl = editProject?.image_url || null;
      if (imageFile) {
        try {
          finalImageUrl = await uploadImage(imageFile);
        } catch (uploadErr) {
          console.error('Image upload failed:', uploadErr);
          notify('Échec du téléchargement de l\'image, mais le projet sera enregistré sans image.', 'warning');
        }
      }

      const payload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        status: formData.status,
        technologies: formData.technologies,
        link: formData.link,
        image_url: finalImageUrl
      };

      let response;
      if (editProject) {
        response = await ProjectsService.updateProjectApiProjectsIdPatch(editProject.id, payload);
      } else {
        response = await ProjectsService.createProjectApiProjectsPost(payload);
      }

      if (response.code === 200 || response.code === 201) {
        notify(editProject ? 'Projet mis à jour avec succès !' : 'Projet créé avec succès !', 'success');
        fetchProjects();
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
    if (window.confirm('Voulez-vous vraiment supprimer ce projet ?')) {
      try {
        const response = await ProjectsService.deleteProjectApiProjectsIdDelete(id);
        if (response.code === 200) {
          notify('Projet supprimé avec succès !', 'success');
          fetchProjects();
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Terminé': return 'success';
      case 'En cours': return 'warning';
      case 'Prototype': return 'info';
      default: return 'default';
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -1, mb: 0.5 }}>
              Gestion des Projets
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Gérez les projets du club
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Tooltip title="Actualiser">
              <IconButton
                onClick={fetchProjects}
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
              onClick={() => handleOpenDialog()}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 700,
                px: 3,
                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
              }}
            >
              Nouveau Projet
            </Button>
          </Box>
        </Box>

        {/* Search and Filters */}
        <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(41.666% - 8px)' } }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Rechercher un projet..."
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
            </Box>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(25% - 8px)' } }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Catégorie"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              >
                <MenuItem value="Tous">Toutes catégories</MenuItem>
                {CATEGORIES.map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </TextField>
            </Box>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(25% - 8px)' } }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Statut"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              >
                <MenuItem value="Tous">Tous les statuts</MenuItem>
                {STATUSES.map((stat) => (
                  <MenuItem key={stat} value={stat}>{stat}</MenuItem>
                ))}
              </TextField>
            </Box>
            <Box sx={{ flex: { xs: 'auto' }, display: 'flex', justifyContent: 'center' }}>
              <Badge badgeContent={filteredProjects.length} color="primary" max={999}>
                <FilterList />
              </Badge>
            </Box>
          </Box>
        </Paper>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      {/* Projects Table */}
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
          <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.875rem' }}>Image</TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.875rem' }}>Titre</TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.875rem' }}>Catégorie</TableCell>
              <TableCell sx={{ fontWeight: 800, fontSize: '0.875rem' }}>Statut</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800, fontSize: '0.875rem' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : filteredProjects.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <CodeIcon sx={{ fontSize: 64, color: alpha(theme.palette.text.secondary, 0.3), mb: 2 }} />
                  <Typography color="text.secondary" sx={{ fontWeight: 600 }}>
                    {searchTerm || categoryFilter !== 'Tous' || statusFilter !== 'Tous'
                      ? 'Aucun projet ne correspond aux filtres'
                      : 'Aucun projet trouvé'}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredProjects.map((project) => (
                <TableRow
                  key={project.id}
                  hover
                  sx={{
                    transition: 'all 0.2s',
                    '&:hover': {
                      bgcolor: alpha(theme.palette.primary.main, 0.02),
                      transform: 'scale(1.002)',
                    }
                  }}
                >
                  <TableCell>
                    <Avatar
                      variant="rounded"
                      src={project.image_url}
                      sx={{
                        width: 56,
                        height: 56,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      }}
                    >
                      <CodeIcon />
                    </Avatar>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {project.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {project.technologies}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={project.category}
                      size="small"
                      variant="outlined"
                      sx={{ borderRadius: 1.5, fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={project.status}
                      size="small"
                      color={getStatusColor(project.status)}
                      sx={{ borderRadius: 1.5, fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Modifier">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleOpenDialog(project)}
                        sx={{
                          '&:hover': {
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                          }
                        }}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Supprimer">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(project.id)}
                        sx={{
                          ml: 1,
                          '&:hover': {
                            bgcolor: alpha(theme.palette.error.main, 0.1),
                          }
                        }}
                      >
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

      {/* Create/Edit Dialog - CONTINUED IN NEXT MESSAGE DUE TO LENGTH */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, pb: 1 }}>
          {editProject ? 'Modifier le projet' : 'Créer un nouveau projet'}
        </DialogTitle>
        <DialogContent dividers sx={{ bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 58.333%' } }}>
              <TextField
                fullWidth
                label="Titre du projet"
                required
                margin="dense"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
              />
              <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                <Box sx={{ flex: '1 1 50%' }}>
                  <TextField
                    select
                    fullWidth
                    label="Catégorie"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        bgcolor: 'white',
                      }
                    }}
                  >
                    {CATEGORIES.map((cat) => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </TextField>
                </Box>
                <Box sx={{ flex: '1 1 50%' }}>
                  <TextField
                    select
                    fullWidth
                    label="Statut"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        bgcolor: 'white',
                      }
                    }}
                  >
                    {STATUSES.map((stat) => (
                      <MenuItem key={stat} value={stat}>{stat}</MenuItem>
                    ))}
                  </TextField>
                </Box>
              </Box>
              <TextField
                fullWidth
                label="Lien (URL)"
                margin="dense"
                sx={{
                  mt: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              />
              <TextField
                fullWidth
                label="Technologies"
                margin="dense"
                placeholder="Ex: React, Node.js, MongoDB"
                sx={{
                  mt: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
                value={formData.technologies}
                onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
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
                    bgcolor: alpha(theme.palette.primary.main, 0.02),
                    border: `2px dashed ${alpha(theme.palette.primary.main, 0.2)}`,
                    borderRadius: 2,
                  }}
                >
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <Box sx={{ textAlign: 'center', p: 3 }}>
                      <CloudUpload sx={{ fontSize: 48, color: alpha(theme.palette.primary.main, 0.3), mb: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        Aperçu de l'image
                      </Typography>
                    </Box>
                  )}
                </Paper>
                <input
                  accept="image/*"
                  style={{ display: 'none' }}
                  id="image-upload"
                  type="file"
                  onChange={handleImageChange}
                />
                <label htmlFor="image-upload">
                  <Button
                    variant="outlined"
                    component="span"
                    startIcon={<CloudUpload />}
                    fullWidth
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      fontWeight: 600,
                    }}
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
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  bgcolor: 'white',
                }
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={handleCloseDialog} sx={{ textTransform: 'none', fontWeight: 600 }}>
            Annuler
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={submitting || !formData.title || !formData.description}
            sx={{
              textTransform: 'none',
              fontWeight: 700,
              borderRadius: 2,
              px: 3,
            }}
          >
            {submitting ? <CircularProgress size={24} color="inherit" /> : 'Enregistrer'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
