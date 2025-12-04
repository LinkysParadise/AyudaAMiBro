import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Button,
  Dialog,
  TextField,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useClubs, useCreateTrainer, useCreatePlayer, useTrainers, usePlayers, useUpdateClub, useDeleteClub } from '../hooks/useApi';
import { ListTable } from '../components/ListTable';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = ({ children, value, index }: TabPanelProps) => {
  return (
    <div hidden={value !== index} role="tabpanel">
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};

export const ClubDetail = () => {
  const { clubId } = useParams<{ clubId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [openTrainerDialog, setOpenTrainerDialog] = useState(false);
  const [openPlayerDialog, setOpenPlayerDialog] = useState(false);
  const [trainerForm, setTrainerForm] = useState({ nombre: '', especialidad: '' });
  const [playerForm, setPlayerForm] = useState({ nombre: '', posicion: '', nivel: 'principiante' });
  const [error, setError] = useState('');

  const { data: clubs } = useClubs();
  const club = clubs?.find((c) => c.id === clubId);
  const { data: trainers } = useTrainers(clubId || '');
  const { data: players } = usePlayers(clubId || '');
  const createTrainerMutation = useCreateTrainer();
  const createPlayerMutation = useCreatePlayer();
  const deleteClubMutation = useDeleteClub();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleAddTrainer = async () => {
    setError('');
    try {
      if (!clubId) throw new Error('Club ID not found');
      await createTrainerMutation.mutateAsync({ clubId, trainerData: trainerForm });
      setTrainerForm({ nombre: '', especialidad: '' });
      setOpenTrainerDialog(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear entrenador');
    }
  };

  const handleAddPlayer = async () => {
    setError('');
    try {
      if (!clubId) throw new Error('Club ID not found');
      await createPlayerMutation.mutateAsync({ clubId, playerData: playerForm });
      setPlayerForm({ nombre: '', posicion: '', nivel: 'principiante' });
      setOpenPlayerDialog(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear jugador');
    }
  };

  const handleDeleteClub = async () => {
    if (clubId && window.confirm('¿Estás seguro de que deseas eliminar este club?')) {
      try {
        await deleteClubMutation.mutateAsync(clubId);
        navigate('/');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al eliminar club');
      }
    }
  };

  if (!club) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h3" sx={{ color: '#0B5FFF', mb: 1 }}>
            {club.nombre}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            {club.ciudad} | {club.descripcion}
          </Typography>
        </Box>
        <Box>
          <Button variant="outlined" color="error" onClick={handleDeleteClub}>
            Eliminar Club
          </Button>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab label={`Entrenadores (${trainers?.length || 0})`} />
          <Tab label={`Jugadores (${players?.length || 0})`} />
        </Tabs>
      </Box>

      {/* Trainers Tab */}
      <TabPanel value={tabValue} index={0}>
        <ListTable
          title="Entrenadores"
          columns={[
            { id: 'nombre', label: 'Nombre' },
            { id: 'especialidad', label: 'Especialidad' },
          ]}
          rows={trainers || []}
          isLoading={false}
          onAdd={() => setOpenTrainerDialog(true)}
          onEdit={() => {}}
          onDelete={() => {}}
          emptyMessage="No hay entrenadores registrados"
        />
      </TabPanel>

      {/* Players Tab */}
      <TabPanel value={tabValue} index={1}>
        <ListTable
          title="Jugadores"
          columns={[
            { id: 'nombre', label: 'Nombre' },
            { id: 'posicion', label: 'Posición' },
            { id: 'nivel', label: 'Nivel' },
            { 
              id: 'deficiencias', 
              label: 'Deficiencias',
              format: (value) => value ? value.substring(0, 50) + '...' : 'N/A'
            },
          ]}
          rows={players || []}
          isLoading={false}
          onAdd={() => setOpenPlayerDialog(true)}
          onEdit={() => {}}
          onDelete={() => {}}
          emptyMessage="No hay jugadores registrados"
        />
      </TabPanel>

      {/* Add Trainer Dialog */}
      <Dialog open={openTrainerDialog} onClose={() => setOpenTrainerDialog(false)}>
        <Box sx={{ p: 3, minWidth: 300 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Añadir Entrenador
          </Typography>
          <TextField
            fullWidth
            label="Nombre"
            value={trainerForm.nombre}
            onChange={(e) => setTrainerForm({ ...trainerForm, nombre: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Especialidad"
            value={trainerForm.especialidad}
            onChange={(e) => setTrainerForm({ ...trainerForm, especialidad: e.target.value })}
            margin="normal"
          />
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Button variant="contained" onClick={handleAddTrainer} sx={{
              background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
            }}>
              Crear
            </Button>
            <Button variant="outlined" onClick={() => setOpenTrainerDialog(false)}>
              Cancelar
            </Button>
          </Box>
        </Box>
      </Dialog>

      {/* Add Player Dialog */}
      <Dialog open={openPlayerDialog} onClose={() => setOpenPlayerDialog(false)}>
        <Box sx={{ p: 3, minWidth: 300 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Añadir Jugador
          </Typography>
          <TextField
            fullWidth
            label="Nombre"
            value={playerForm.nombre}
            onChange={(e) => setPlayerForm({ ...playerForm, nombre: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Posición"
            value={playerForm.posicion}
            onChange={(e) => setPlayerForm({ ...playerForm, posicion: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Nivel"
            select
            value={playerForm.nivel}
            onChange={(e) => setPlayerForm({ ...playerForm, nivel: e.target.value })}
            margin="normal"
            SelectProps={{
              native: true,
            }}
          >
            <option value="principiante">Principiante</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
            <option value="profesional">Profesional</option>
          </TextField>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Button variant="contained" onClick={handleAddPlayer} sx={{
              background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
            }}>
              Crear
            </Button>
            <Button variant="outlined" onClick={() => setOpenPlayerDialog(false)}>
              Cancelar
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Container>
  );
};
