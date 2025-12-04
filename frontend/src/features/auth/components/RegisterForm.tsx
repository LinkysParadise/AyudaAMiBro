import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  registerTrainerSchema,
  RegisterTrainerFormData,
  registerAthleteSchema,
  RegisterAthleteFormData,
} from '../services/validation';
import { useRegisterTrainer, useRegisterAthlete } from '../hooks/useAuthMutations';
import { useQuery } from '@tanstack/react-query';
import api from '../../../lib/api';
import { Link } from 'react-router-dom';

const getClubs = async () => {
  const response = await api.get('/clubs'); // Assuming a public endpoint to list clubs
  return response.data;
};

export const RegisterForm = () => {
  const [role, setRole] = useState<'trainer' | 'athlete'>('trainer');

  const { data: clubs, isLoading: isLoadingClubs } = useQuery({
    queryKey: ['clubs'],
    queryFn: getClubs,
    enabled: role === 'athlete',
  });

  const {
    register: registerTrainer,
    handleSubmit: handleTrainerSubmit,
    formState: { errors: trainerErrors },
  } = useForm<RegisterTrainerFormData>({
    resolver: zodResolver(registerTrainerSchema),
  });

  const {
    register: registerAthlete,
    handleSubmit: handleAthleteSubmit,
    formState: { errors: athleteErrors },
  } = useForm<RegisterAthleteFormData>({
    resolver: zodResolver(registerAthleteSchema),
  });

  const { mutate: registerTrainerMutation, isPending: isRegisteringTrainer } = useRegisterTrainer();
  const { mutate: registerAthleteMutation, isPending: isRegisteringAthlete } = useRegisterAthlete();

  const onTrainerSubmit = (data: RegisterTrainerFormData) => {
    registerTrainerMutation(data);
  };

  const onAthleteSubmit = (data: RegisterAthleteFormData) => {
    registerAthleteMutation(data);
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '2rem' }}>
      <h2>Registro</h2>
      <div>
        <button onClick={() => setRole('trainer')} style={{ marginRight: '1rem', padding: '0.5rem', background: role === 'trainer' ? 'lightblue' : 'white' }}>Soy Entrenador</button>
        <button onClick={() => setRole('athlete')} style={{ padding: '0.5rem', background: role === 'athlete' ? 'lightblue' : 'white' }}>Soy Atleta</button>
      </div>

      {role === 'trainer' ? (
        <form onSubmit={handleTrainerSubmit(onTrainerSubmit)} style={{ marginTop: '1rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="trainerName">Nombre</label>
            <input id="trainerName" {...registerTrainer('nombre')} style={{ width: '100%', padding: '0.5rem' }} />
            {trainerErrors.nombre && <p style={{ color: 'red' }}>{trainerErrors.nombre.message}</p>}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="trainerEmail">Email</label>
            <input id="trainerEmail" {...registerTrainer('email')} type="email" style={{ width: '100%', padding: '0.5rem' }} />
            {trainerErrors.email && <p style={{ color: 'red' }}>{trainerErrors.email.message}</p>}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="trainerPassword">Contraseña</label>
            <input id="trainerPassword" {...registerTrainer('password')} type="password" style={{ width: '100%', padding: '0.5rem' }} />
            {trainerErrors.password && <p style={{ color: 'red' }}>{trainerErrors.password.message}</p>}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="clubName">Nombre del Club</label>
            <input id="clubName" {...registerTrainer('club_nombre')} style={{ width: '100%', padding: '0.5rem' }} />
            {trainerErrors.club_nombre && <p style={{ color: 'red' }}>{trainerErrors.club_nombre.message}</p>}
          </div>
          <button type="submit" disabled={isRegisteringTrainer} className="gradient-primary" style={{ width: '100%', padding: '0.75rem', color: 'white', border: 'none', borderRadius: '4px' }}>
            {isRegisteringTrainer ? 'Registrando...' : 'Registrar Entrenador'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleAthleteSubmit(onAthleteSubmit)} style={{ marginTop: '1rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="athleteName">Nombre</label>
            <input id="athleteName" {...registerAthlete('nombre')} style={{ width: '100%', padding: '0.5rem' }} />
            {athleteErrors.nombre && <p style={{ color: 'red' }}>{athleteErrors.nombre.message}</p>}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="athleteEmail">Email</label>
            <input id="athleteEmail" {...registerAthlete('email')} type="email" style={{ width: '100%', padding: '0.5rem' }} />
            {athleteErrors.email && <p style={{ color: 'red' }}>{athleteErrors.email.message}</p>}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="athletePassword">Contraseña</label>
            <input id="athletePassword" {...registerAthlete('password')} type="password" style={{ width: '100%', padding: '0.5rem' }} />
            {athleteErrors.password && <p style={{ color: 'red' }}>{athleteErrors.password.message}</p>}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="clubId">Club</label>
            <select id="clubId" {...registerAthlete('club_id')} disabled={isLoadingClubs} style={{ width: '100%', padding: '0.5rem' }}>
              {isLoadingClubs ? <option>Cargando clubs...</option> : clubs?.map((club: any) => <option key={club.id} value={club.id}>{club.nombre}</option>)}
            </select>
            {athleteErrors.club_id && <p style={{ color: 'red' }}>{athleteErrors.club_id.message}</p>}
          </div>
          <button type="submit" disabled={isRegisteringAthlete} className="gradient-primary" style={{ width: '100%', padding: '0.75rem', color: 'white', border: 'none', borderRadius: '4px' }}>
            {isRegisteringAthlete ? 'Registrando...' : 'Registrar Atleta'}
          </button>
        </form>
      )}
      <p style={{ marginTop: '1rem' }}>
        ¿Ya tienes cuenta? <Link to="/login">Inicia Sesión</Link>
      </p>
    </div>
  );
};
