import { useParams } from 'react-router-dom';
import { useGetClubById } from '../hooks/useClubs';

export const ClubDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: club, isLoading, error } = useGetClubById(id!);

  if (isLoading) return <div>Cargando club...</div>;
  if (error) return <div>Error al cargar el club: {error.message}</div>;
  if (!club) return <div>Club no encontrado</div>;

  return (
    <div>
      <h2>{club.nombre}</h2>
      <p><strong>Ciudad:</strong> {club.ciudad}</p>
      <p><strong>Descripción:</strong> {club.descripcion || 'N/A'}</p>
    </div>
  );
};
