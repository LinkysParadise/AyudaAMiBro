import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { clubSchema, ClubFormData } from '../services/validation';
import { useCreateClub } from '../hooks/useClubs';
import { useNavigate } from 'react-router-dom';

export const ClubCreateForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClubFormData>({
    resolver: zodResolver(clubSchema),
  });

  const { mutate: createClub, isPending, error } = useCreateClub();

  const onSubmit = (data: ClubFormData) => {
    createClub(data, {
      onSuccess: () => {
        navigate('/clubs');
      },
    });
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '2rem' }}>
      <h2>Crear Club</h2>
      {error && <p style={{ color: 'red' }}>{error.message}</p>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="clubName">Nombre del Club</label>
          <input id="clubName" {...register('nombre')} style={{ width: '100%', padding: '0.5rem' }} />
          {errors.nombre && <p style={{ color: 'red' }}>{errors.nombre.message}</p>}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="cityName">Ciudad</label>
          <input id="cityName" {...register('ciudad')} style={{ width: '100%', padding: '0.5rem' }} />
          {errors.ciudad && <p style={{ color: 'red' }}>{errors.ciudad.message}</p>}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="description">Descripción (Opcional)</label>
          <textarea id="description" {...register('descripcion')} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <button type="submit" disabled={isPending} className="gradient-primary" style={{ width: '100%', padding: '0.75rem', color: 'white', border: 'none', borderRadius: '4px' }}>
          {isPending ? 'Creando...' : 'Crear Club'}
        </button>
      </form>
    </div>
  );
};
