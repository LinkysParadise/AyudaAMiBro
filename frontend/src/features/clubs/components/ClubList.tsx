import { Link } from 'react-router-dom';
import { useGetClubs } from '../hooks/useClubs';

export const ClubList = () => {
  const { data: clubs, isLoading, error } = useGetClubs();

  if (isLoading) return <div>Cargando clubs...</div>;
  if (error) return <div>Error al cargar los clubs: {error.message}</div>;

  return (
    <div>
      <h2>Mis Clubs</h2>
      <Link to="/clubs/new">Crear Club</Link>
      {clubs && clubs.length > 0 ? (
        <ul>
          {clubs.map((club: any) => (
            <li key={club.id}>
              <Link to={`/clubs/${club.id}`}>{club.nombre}</Link> - {club.ciudad}
            </li>
          ))}
        </ul>
      ) : (
        <p>No tienes clubs. ¡Crea uno!</p>
      )}
    </div>
  );
};
