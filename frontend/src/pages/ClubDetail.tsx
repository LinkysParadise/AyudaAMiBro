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
  IconButton,
  TableContainer,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import {
  useClubs,
  useCreateTrainer,
  useUpdateTrainer,
  useDeleteTrainer,
  useTrainers,
  useCreatePlayer,
  useUpdatePlayer,
  useDeletePlayer,
  usePlayers,
} from '../hooks/useApi';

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

interface TrainerFormData {
  nombre: string;
  email: string;
  especialidad: string;
  experiencia: number;
  telefono: string;
  activo: boolean;
}

interface PlayerFormData {
  nombre: string;
  edad: number;
  posicion: string;
  nivel: string;
  deficiencias: string;
  activo: boolean;
}

const initialTrainerForm: TrainerFormData = {
  nombre: '',
  email: '',
  especialidad: '',
  experiencia: 0,
  telefono: '',
  activo: true,
};

const initialPlayerForm: PlayerFormData = {
  nombre: '',
  edad: 0,
  posicion: '',
  nivel: 'principiante',
  deficiencias: '',
  activo: true,
};

export const ClubDetail = () => {
  const { clubId } = useParams<{ clubId: string }>();
  const navigate = useNavigate();
  const { user, userData, loading } = useAuth();
  
  const clubIdNum = clubId ? parseInt(clubId) : null;
  const [tabValue, setTabValue] = useState(0);
  const [error, setError] = useState('');

  // Trainer dialog state
  const [openTrainerDialog, setOpenTrainerDialog] = useState(false);
  const [editingTrainerId, setEditingTrainerId] = useState<number | null>(null);
  const [trainerForm, setTrainerForm] = useState<TrainerFormData>(initialTrainerForm);

  // Player dialog state
  const [openPlayerDialog, setOpenPlayerDialog] = useState(false);
  const [editingPlayerId, setEditingPlayerId] = useState<number | null>(null);
  const [playerForm, setPlayerForm] = useState<PlayerFormData>(initialPlayerForm);

  const { data: clubs } = useClubs();
  const club = clubs?.find((c) => c.id === clubIdNum);
  const { data: trainers } = useTrainers(clubIdNum);
  const { data: players } = usePlayers(clubIdNum);

  const createTrainerMutation = useCreateTrainer(clubIdNum);
  const updateTrainerMutation = useUpdateTrainer();
  const deleteTrainerMutation = useDeleteTrainer(clubIdNum);

  const createPlayerMutation = useCreatePlayer(clubIdNum);
  const updatePlayerMutation = useUpdatePlayer();
  const deletePlayerMutation = useDeletePlayer(clubIdNum);

  useEffect(() => {
    if (!loading && !user && !userData) {
      navigate('/login');
    }
  }, [loading, user, userData, navigate]);

  // ===== TRAINER HANDLERS =====
  const handleOpenTrainerDialog = (trainer?: any) => {
    if (trainer) {
      setEditingTrainerId(trainer.id);
      setTrainerForm({
        nombre: trainer.nombre,
        email: trainer.email,
        especialidad: trainer.especialidad,
        experiencia: trainer.experiencia,
        telefono: trainer.telefono || '',
        activo: trainer.activo,
      });
    } else {
      setEditingTrainerId(null);
      setTrainerForm(initialTrainerForm);
    }
    setOpenTrainerDialog(true);
  };

  const handleCloseTrainerDialog = () => {
    setOpenTrainerDialog(false);
    setEditingTrainerId(null);
    setTrainerForm(initialTrainerForm);
  };

  const handleSaveTrainer = async () => {
    setError('');
    try {
      if (!trainerForm.nombre || !trainerForm.email) {
        setError('El nombre y email son requeridos');
        return;
      }

      if (editingTrainerId) {
        await updateTrainerMutation.mutateAsync({
          id: editingTrainerId,
          trainer: trainerForm,
        });
      } else {
        await createTrainerMutation.mutateAsync(trainerForm);
      }

      handleCloseTrainerDialog();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar entrenador');
    }
  };

  const handleDeleteTrainer = async (trainerId: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este entrenador?')) {
      try {
        await deleteTrainerMutation.mutateAsync(trainerId);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al eliminar entrenador');
      }
    }
  };

  // ===== PLAYER HANDLERS =====
  const handleOpenPlayerDialog = (player?: any) => {
    if (player) {
      setEditingPlayerId(player.id);
      setPlayerForm({
        nombre: player.nombre,
        edad: player.edad,
        posicion: player.posicion,
        nivel: player.nivel,
        deficiencias: player.deficiencias || '',
        activo: player.activo,
      });
    } else {
      setEditingPlayerId(null);
      setPlayerForm(initialPlayerForm);
    }
    setOpenPlayerDialog(true);
  };

  const handleClosePlayerDialog = () => {
    setOpenPlayerDialog(false);
    setEditingPlayerId(null);
    setPlayerForm(initialPlayerForm);
  };

  const handleSavePlayer = async () => {
    setError('');
    try {
      if (!playerForm.nombre || !playerForm.posicion) {
        setError('El nombre y posición son requeridos');
        return;
      }

      if (editingPlayerId) {
        await updatePlayerMutation.mutateAsync({
          id: editingPlayerId,
          player: playerForm,
        });
      } else {
        await createPlayerMutation.mutateAsync(playerForm);
      }

      handleClosePlayerDialog();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar jugador');
    }
  };

  const handleDeletePlayer = async (playerId: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este jugador?')) {
      try {
        await deletePlayerMutation.mutateAsync(playerId);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al eliminar jugador');
      }
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!club) {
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
          <Button
            onClick={() => navigate('/')}
            sx={{ mb: 2, color: '#0B5FFF' }}
          >
            ← Volver
          </Button>
          <Typography variant="h3" sx={{ color: '#0B5FFF', mb: 1 }}>
            {club.nombre}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            {club.ciudad}
            {club.descripcion && ` | ${club.descripcion}`}
          </Typography>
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
        <Box sx={{ mb: 2 }}>
          <Button
            variant="contained"
            onClick={() => handleOpenTrainerDialog()}
            sx={{
              background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
            }}
          >
            + Añadir Entrenador
          </Button>
        </Box>

        {trainers && trainers.length > 0 ? (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell>Nombre</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Especialidad</TableCell>
                  <TableCell>Experiencia</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {trainers.map((trainer) => (
                  <TableRow key={trainer.id}>
                    <TableCell>{trainer.nombre}</TableCell>
                    <TableCell>{trainer.email}</TableCell>
                    <TableCell>{trainer.especialidad}</TableCell>
                    <TableCell>{trainer.experiencia} años</TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={() => handleOpenTrainerDialog(trainer)}
                        title="Editar"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteTrainer(trainer.id)}
                        title="Eliminar"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography color="textSecondary" sx={{ textAlign: 'center', py: 3 }}>
            No hay entrenadores registrados
          </Typography>
        )}
      </TabPanel>

      {/* Players Tab */}
      <TabPanel value={tabValue} index={1}>
        <Box sx={{ mb: 2 }}>
          <Button
            variant="contained"
            onClick={() => handleOpenPlayerDialog()}
            sx={{
              background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
            }}
          >
            + Añadir Jugador
          </Button>
        </Box>

        {players && players.length > 0 ? (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell>Nombre</TableCell>
                  <TableCell>Edad</TableCell>
                  <TableCell>Posición</TableCell>
                  <TableCell>Nivel</TableCell>
                  <TableCell>Deficiencias</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {players.map((player) => (
                  <TableRow key={player.id}>
                    <TableCell>{player.nombre}</TableCell>
                    <TableCell>{player.edad}</TableCell>
                    <TableCell>{player.posicion}</TableCell>
                    <TableCell>{player.nivel}</TableCell>
                    <TableCell>
                      {player.deficiencias
                        ? player.deficiencias.substring(0, 30) + '...'
                        : 'N/A'}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={() => handleOpenPlayerDialog(player)}
                        title="Editar"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeletePlayer(player.id)}
                        title="Eliminar"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography color="textSecondary" sx={{ textAlign: 'center', py: 3 }}>
            No hay jugadores registrados
          </Typography>
        )}
      </TabPanel>

      {/* Trainer Dialog */}
      <Dialog open={openTrainerDialog} onClose={handleCloseTrainerDialog} maxWidth="sm" fullWidth>
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#0B5FFF' }}>
            {editingTrainerId ? 'Editar Entrenador' : 'Añadir Entrenador'}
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
            label="Email"
            type="email"
            value={trainerForm.email}
            onChange={(e) => setTrainerForm({ ...trainerForm, email: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Especialidad"
            value={trainerForm.especialidad}
            onChange={(e) => setTrainerForm({ ...trainerForm, especialidad: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Experiencia (años)"
            type="number"
            value={trainerForm.experiencia}
            onChange={(e) => setTrainerForm({ ...trainerForm, experiencia: parseInt(e.target.value) || 0 })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Teléfono"
            value={trainerForm.telefono}
            onChange={(e) => setTrainerForm({ ...trainerForm, telefono: e.target.value })}
            margin="normal"
          />
          <Box sx={{ mt: 3, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={handleCloseTrainerDialog}>
              Cancelar
            </Button>
            <Button
              variant="contained"
              onClick={handleSaveTrainer}
              disabled={createTrainerMutation.isLoading || updateTrainerMutation.isLoading}
              sx={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
              }}
            >
              {editingTrainerId ? 'Actualizar' : 'Crear'}
            </Button>
          </Box>
        </Box>
      </Dialog>

      {/* Player Dialog */}
      <Dialog open={openPlayerDialog} onClose={handleClosePlayerDialog} maxWidth="sm" fullWidth>
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#0B5FFF' }}>
            {editingPlayerId ? 'Editar Jugador' : 'Añadir Jugador'}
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
            label="Edad"
            type="number"
            value={playerForm.edad}
            onChange={(e) => setPlayerForm({ ...playerForm, edad: parseInt(e.target.value) || 0 })}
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
          <TextField
            fullWidth
            label="Deficiencias (Opcional)"
            value={playerForm.deficiencias}
            onChange={(e) => setPlayerForm({ ...playerForm, deficiencias: e.target.value })}
            margin="normal"
            multiline
            rows={3}
            placeholder="Describe cualquier deficiencia o área de mejora..."
          />
          <Box sx={{ mt: 3, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={handleClosePlayerDialog}>
              Cancelar
            </Button>
            <Button
              variant="contained"
              onClick={handleSavePlayer}
              disabled={createPlayerMutation.isLoading || updatePlayerMutation.isLoading}
              sx={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
              }}
            >
              {editingPlayerId ? 'Actualizar' : 'Crear'}
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Container>
  );
};
