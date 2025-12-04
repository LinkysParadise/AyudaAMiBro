import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
} from 'react-router-dom';
import { useAuth } from './providers/AuthProvider';
import { LoginForm } from './features/auth/components/LoginForm';
import { RegisterForm } from './features/auth/components/RegisterForm';
import { Home } from './pages/Home';
import { ClubList } from './features/clubs/components/ClubList';
import { ClubCreateForm } from './features/clubs/components/ClubCreateForm';
import { ClubDetail } from './features/clubs/components/ClubDetail';

const ProtectedRoute = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginForm />,
  },
  {
    path: '/register',
    element: <RegisterForm />,
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/clubs',
        element: <ClubList />,
      },
      {
        path: '/clubs/new',
        element: <ClubCreateForm />,
      },
      {
        path: '/clubs/:id',
        element: <ClubDetail />,
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
