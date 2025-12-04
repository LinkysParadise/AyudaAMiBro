import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, Container, Typography, Button } from '@mui/material';
import { QueryClientProvider, QueryClient } from 'react-query';
import { AuthProvider } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { RoleSelection } from './pages/RoleSelection';
import { SignUpTrainer } from './pages/SignUpTrainer';
import { SignUpAthlete } from './pages/SignUpAthlete';
import { ClubDetail } from './pages/ClubDetail';
import { useEffect, useState } from 'react';

const queryClient = new QueryClient();

const theme = createTheme({
  palette: {
    primary: {
      main: '#0B5FFF',
      light: '#2E9AFE',
      dark: '#003D99',
    },
    secondary: {
      main: '#66CCFF',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.25rem',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
    },
  },
});

interface AppState {
  hasError: boolean;
  error: string;
}

function App() {
  const [appState, setAppState] = useState<AppState>({ hasError: false, error: '' });

  useEffect(() => {
    const errorHandler = (event: ErrorEvent) => {
      console.error('Global error:', event.error);
      setAppState({ hasError: true, error: event.error?.message || 'Error desconocido' });
    };

    const unhandledRejectionHandler = (event: PromiseRejectionEvent) => {
      console.error('Unhandled rejection:', event.reason);
      setAppState({ hasError: true, error: event.reason?.message || 'Error no controlado' });
    };

    window.addEventListener('error', errorHandler);
    window.addEventListener('unhandledrejection', unhandledRejectionHandler);

    return () => {
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', unhandledRejectionHandler);
    };
  }, []);

  if (appState.hasError) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="md" sx={{ py: 8 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="error" gutterBottom>
              Error en la aplicación
            </Typography>
            <Typography variant="body1" paragraph color="textSecondary">
              {appState.error}
            </Typography>
            <Button
              variant="contained"
              onClick={() => setAppState({ hasError: false, error: '' })}
              sx={{ background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)' }}
            >
              Reintentar
            </Button>
          </Box>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <AuthProvider>
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/role-selection" element={<RoleSelection />} />
              <Route path="/signup/trainer" element={<SignUpTrainer />} />
              <Route path="/signup/athlete" element={<SignUpAthlete />} />
              <Route path="/club/:clubId" element={<ClubDetail />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AuthProvider>
        </Router>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
