import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Container,
  Dialog,
  TextField,
  Alert,
  CircularProgress,
  IconButton,
} from '@mui/material';
import { Add as AddIcon, Logout as LogoutIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useClubs, useCreateClub, useUpdateClub, useDeleteClub } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface ClubFormData {
  nombre: string;
  ciudad: string;
  descripcion: string;
  logo_url?: string;
}

export const Home = () => {
  const { data: clubs, isLoading } = useClubs();
  const { user, userData, loading, signOut } = useAuth();
  const navigate = useNavigate();
  
  const [openDialog, setOpenDialog] = useState(false);
  const [editingClubId, setEditingClubId] = useState<number | null>(null);
  const [formData, setFormData] = useState<ClubFormData>({
    nombre: '',
    ciudad: '',
    descripcion: '',
    logo_url: '',
  });
  const [error, setError] = useState('');
  
  const createClubMutation = useCreateClub();
  const updateClubMutation = useUpdateClub();
  const deleteClubMutation = useDeleteClub();

  useEffect(() => {
    if (!loading && !user && !userData) {
      navigate('/login');
    }
  }, [loading, user, userData, navigate]);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleOpenDialog = (club?: any) => {
    if (club) {
      setEditingClubId(club.id);
      setFormData({
        nombre: club.nombre,
        ciudad: club.ciudad,
        descripcion: club.descripcion || '',
        logo_url: club.logo_url || '',
      });
    } else {
      setEditingClubId(null);
      setFormData({
        nombre: '',
        ciudad: '',
        descripcion: '',
        logo_url: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingClubId(null);
    setFormData({
      nombre: '',
      ciudad: '',
      descripcion: '',
      logo_url: '',
    });
  };

  const handleSaveClub = async () => {
    setError('');
    try {
      if (!formData.nombre || !formData.ciudad) {
        setError('El nombre y la ciudad son requeridos');
        return;
      }

      const clubData = {
        nombre: formData.nombre,
        ciudad: formData.ciudad,
        descripcion: formData.descripcion,
        logo_url: formData.logo_url || undefined,
        activo: true,
      };

      if (editingClubId) {
        await updateClubMutation.mutateAsync({
          id: editingClubId,
          club: clubData,
        });
      } else {
        await createClubMutation.mutateAsync(clubData);
      }

      handleCloseDialog();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar club');
    }
  };

  const handleDeleteClub = async (clubId: number, clubName: string) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar "${clubName}"? Esta acción no se puede deshacer.`)) {
      try {
        await deleteClubMutation.mutateAsync(clubId);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al eliminar club');
      }
    }
  };

  if (loading || isLoading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#0B5FFF' }}>
            {userData?.nombre ? `Bienvenido, ${userData.nombre}` : 'Mis Clubes'}
          </Typography>
          {userData && (
            <Typography variant="body2" sx={{ color: '#666', mt: 1 }}>
              Rol: <strong>{userData.rol === 'entrenador' ? 'Entrenador' : 'Deportista'}</strong>
            </Typography>
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {userData?.rol === 'entrenador' && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
              }}
            >
              Crear Club
            </Button>
          )}
          <Button
            variant="outlined"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{ color: '#0B5FFF', borderColor: '#0B5FFF' }}
          >
            Cerrar Sesión
          </Button>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {clubs && clubs.length > 0 ? (
        <Grid container spacing={3}>
          {clubs.map((club) => (
            <Grid item xs={12} sm={6} md={4} key={club.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(135deg, rgba(11, 95, 255, 0.1) 0%, rgba(46, 154, 254, 0.1) 50%, rgba(102, 204, 255, 0.1) 100%)',
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'scale(1.02)',
                  },
                }}
              >
                <CardMedia
                  component="div"
                  sx={{
                    height: 200,
                    background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate(`/club/${club.id}`)}
                >
                  {club.logo_url ? (
                    <img src={club.logo_url} alt={club.nombre} style={{ maxHeight: '100%', maxWidth: '100%' }} />
                  ) : (
                    <Typography variant="h1" sx={{ color: 'white', opacity: 0.3 }}>
                      {club.nombre.charAt(0)}
                    </Typography>
                  )}
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5">
                    {club.nombre}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {club.ciudad}
                  </Typography>
                  {club.descripcion && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {club.descripcion}
                    </Typography>
                  )}
                </CardContent>
                <Box sx={{ p: 1, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                  {userData?.rol === 'entrenador' && (
                    <>
                      <IconButton
                        size="small"
                        onClick={() => handleOpenDialog(club)}
                        title="Editar club"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteClub(club.id, club.nombre)}
                        title="Eliminar club"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </>
                  )}
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="body1" paragraph>
            {userData?.rol === 'entrenador'
              ? 'Aún no tienes clubs creados. ¡Crea uno para comenzar!'
              : 'No estás registrado en ningún club. Pídele el ID del club a tu entrenador.'}
          </Typography>
          {userData?.rol === 'entrenador' && (
            <Button
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
                color: 'white',
              }}
              onClick={() => handleOpenDialog()}
            >
              Crear Club
            </Button>
          )}
        </Box>
      )}

      {/* Create/Edit Club Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#0B5FFF' }}>
            {editingClubId ? 'Editar Club' : 'Crear Nuevo Club'}
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            fullWidth
            label="Nombre del Club"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            margin="normal"
            placeholder="Ej: Voleibol Unidos"
          />
          <TextField
            fullWidth
            label="Ciudad"
            value={formData.ciudad}
            onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
            margin="normal"
            placeholder="Ej: Madrid"
          />
          <TextField
            fullWidth
            label="Descripción (Opcional)"
            value={formData.descripcion}
            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            margin="normal"
            multiline
            rows={3}
            placeholder="Describe tu club..."
          />
          <TextField
            fullWidth
            label="URL del Logo (Opcional)"
            value={formData.logo_url}
            onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
            margin="normal"
            placeholder="https://ejemplo.com/logo.png"
          />
          <Box sx={{ mt: 3, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={handleCloseDialog}>
              Cancelar
            </Button>
            <Button
              variant="contained"
              onClick={handleSaveClub}
              disabled={createClubMutation.isLoading || updateClubMutation.isLoading}
              sx={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
              }}
            >
              {editingClubId ? 'Actualizar' : 'Crear'} Club
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Container>
  );
};
