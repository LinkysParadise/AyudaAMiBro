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
} from '@mui/material';
import { Add as AddIcon, Logout as LogoutIcon } from '@mui/icons-material';
import { useClubs, useCreateClub } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const { data: clubs, isLoading } = useClubs();
  const { user, userData, signOut } = useAuth();
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    ciudad: '',
    descripcion: '',
    logoUrl: '',
  });
  const [error, setError] = useState('');
  const createClubMutation = useCreateClub();

  useEffect(() => {
    // Comment out authentication check for development
    // if (!user) {
    //   navigate('/login');
    // }
  }, [user, navigate]);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleCreateClub = async () => {
    setError('');
    try {
      if (!formData.nombre || !formData.ciudad) {
        setError('El nombre y la ciudad son requeridos');
        return;
      }

      await createClubMutation.mutateAsync({
        nombre: formData.nombre,
        ciudad: formData.ciudad,
        descripcion: formData.descripcion,
        logo_url: formData.logoUrl || undefined,
      });

      setFormData({ nombre: '', ciudad: '', descripcion: '', logoUrl: '' });
      setOpenDialog(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear club');
    }
  };

  if (isLoading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  // Show content even without user in development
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
              onClick={() => setOpenDialog(true)}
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
                  cursor: 'pointer',
                  background: 'linear-gradient(135deg, rgba(11, 95, 255, 0.1) 0%, rgba(46, 154, 254, 0.1) 50%, rgba(102, 204, 255, 0.1) 100%)',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    transition: 'transform 0.3s',
                  },
                }}
                onClick={() => navigate(`/club/${club.id}`)}
              >
                <CardMedia
                  component="div"
                  sx={{
                    height: 200,
                    background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {club.logo_url ? (
                    <img src={club.logo_url} alt={club.nombre} style={{ maxHeight: '100%', maxWidth: '100%' }} />
                  ) : (
                    <Typography variant="h1" sx={{ color: 'white', opacity: 0.3 }}>
                      {club.nombre.charAt(0)}
                    </Typography>
                  )}
                </CardMedia>
                <CardContent>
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
              onClick={() => setOpenDialog(true)}
            >
              Crear Club
            </Button>
          )}
        </Box>
      )}

      {/* Create Club Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#0B5FFF' }}>
            Crear Nuevo Club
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
            value={formData.logoUrl}
            onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
            margin="normal"
            placeholder="https://ejemplo.com/logo.png"
          />
          <Box sx={{ mt: 3, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => setOpenDialog(false)}>
              Cancelar
            </Button>
            <Button
              variant="contained"
              onClick={handleCreateClub}
              disabled={createClubMutation.isLoading}
              sx={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
              }}
            >
              {createClubMutation.isLoading ? 'Creando...' : 'Crear Club'}
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Container>
  );
};
