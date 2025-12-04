import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { authService, AuthUser } from '../lib/supabase';

export interface UserData {
  id: string;
  email: string;
  nombre: string;
  rol: 'entrenador' | 'deportista' | 'usuario';
  club_id?: number;
  club_nombre?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  userData: UserData | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Primero intentar obtener del localStorage (para login con rol)
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          try {
            const data = JSON.parse(storedUser);
            setUserData(data);
          } catch (e) {
            console.warn('Error parsing stored user:', e);
          }
        }

        // Try to get user from Supabase (mock will return null, which is fine)
        try {
          const { data } = await authService.getUser();
          if (data?.user) {
            setUser({
              id: data.user.id,
              email: data.user.email || '',
              user_metadata: data.user.user_metadata,
            });
          }
        } catch (e) {
          console.warn('Error getting Supabase user:', e);
        }
      } catch (error) {
        console.warn('Auth initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    const { data, error } = await authService.signUp(email, password, fullName);
    if (error) throw error;
    if (data.user) {
      setUser({
        id: data.user.id,
        email: data.user.email || '',
        user_metadata: data.user.user_metadata,
      });
    }
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await authService.signIn(email, password);
    if (error) throw error;
    if (data.user) {
      setUser({
        id: data.user.id,
        email: data.user.email || '',
        user_metadata: data.user.user_metadata,
      });
    }
  };

  const signOut = async () => {
    const { error } = await authService.signOut();
    if (error) throw error;
    setUser(null);
    setUserData(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, userData, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
