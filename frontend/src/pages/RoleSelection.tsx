import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, Typography, Card, CardContent } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';

export const RoleSelection = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h4" sx={{ color: '#0B5FFF', mb: 2 }}>
          Elige tu rol
        </Typography>
        <Typography variant="body1" sx={{ color: '#666' }}>
          Selecciona si eres entrenador o deportista
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
        {/* Trainer Card */}
        <Card
          sx={{
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: '0 8px 24px rgba(11, 95, 255, 0.3)',
              transform: 'translateY(-4px)',
            },
          }}
          onClick={() => navigate('/signup/trainer')}
        >
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <SchoolIcon sx={{ fontSize: 48, color: '#0B5FFF', mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>
              Entrenador
            </Typography>
            <Typography variant="caption" sx={{ color: '#666' }}>
              Crea un club y gestiona deportistas
            </Typography>
          </CardContent>
        </Card>

        {/* Athlete Card */}
        <Card
          sx={{
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: '0 8px 24px rgba(11, 95, 255, 0.3)',
              transform: 'translateY(-4px)',
            },
          }}
          onClick={() => navigate('/signup/athlete')}
        >
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <PersonIcon sx={{ fontSize: 48, color: '#0B5FFF', mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>
              Deportista
            </Typography>
            <Typography variant="caption" sx={{ color: '#666' }}>
              Únete a un club y entrena
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Button
          variant="text"
          sx={{ color: '#0B5FFF' }}
          onClick={() => navigate('/login')}
        >
          ¿Ya tienes cuenta? Inicia sesión
        </Button>
      </Box>
    </Container>
  );
};
