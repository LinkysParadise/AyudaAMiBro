import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Container, Typography, Alert } from '@mui/material';
import { getApi } from '../lib/api';

export const SignUpAthlete = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [clubId, setClubId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const api = getApi();
      const response = await api.post('/auth/register/athlete', {
        email,
        password,
        nombre: fullName,
        club_id: parseInt(clubId),
      });

      // Store user info
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('token', `mock-token-${response.data.id}`);

      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#0B5FFF', mb: 2 }}>
          Registrate como Deportista
        </Typography>
        <Typography variant="body1">Crea tu cuenta y únete a un club</Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box component="form" onSubmit={handleSignUp}>
        <TextField
          fullWidth
          label="Nombre Completo"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          label="Contraseña"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          label="ID del Club"
          type="number"
          value={clubId}
          onChange={(e) => setClubId(e.target.value)}
          margin="normal"
          required
          helperText="Pídele el ID del club a tu entrenador"
        />
        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
            color: 'white',
          }}
          type="submit"
          disabled={loading}
        >
          {loading ? 'Registrando...' : 'Registrarse como Deportista'}
        </Button>
        <Button
          fullWidth
          variant="text"
          sx={{ mt: 2 }}
          onClick={() => navigate('/role-selection')}
        >
          Cambiar rol
        </Button>
        <Button
          fullWidth
          variant="text"
          sx={{ mt: 1 }}
          onClick={() => navigate('/login')}
        >
          ¿Ya tienes cuenta? Inicia sesión
        </Button>
      </Box>
    </Container>
  );
};
