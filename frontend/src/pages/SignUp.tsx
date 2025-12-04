import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const SignUp = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirigir a la selección de rol
    navigate('/role-selection', { replace: true });
  }, [navigate]);

  return null;
};
