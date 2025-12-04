import { useAuth } from '../providers/AuthProvider';

export const Home = () => {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Bienvenido, {user?.nombre}</h1>
      <p>Has iniciado sesión como {user?.rol}.</p>
      <button onClick={logout} style={{ marginTop: '1rem', padding: '0.5rem' }}>
        Cerrar Sesión
      </button>
    </div>
  );
};
