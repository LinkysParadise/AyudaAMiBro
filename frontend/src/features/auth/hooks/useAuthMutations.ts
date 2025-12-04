import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '../../../lib/api';
import { useAuth } from '../../../providers/AuthProvider';
import {
  LoginFormData,
  RegisterTrainerFormData,
  RegisterAthleteFormData,
} from '../services/validation';

// Login
const loginRequest = async (data: LoginFormData) => {
  const response = await api.post('/auth/login', data);
  return response.data;
};

export const useLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      login({ id: data.id, email: data.email, nombre: data.nombre, rol: data.rol }, data.token);
      navigate('/');
    },
  });
};

// Register Trainer
const registerTrainerRequest = async (data: RegisterTrainerFormData) => {
  const response = await api.post('/auth/register/trainer', data);
  return response.data;
};

export const useRegisterTrainer = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerTrainerRequest,
    onSuccess: () => {
      navigate('/login');
    },
  });
};

// Register Athlete
const registerAthleteRequest = async (data: RegisterAthleteFormData) => {
  const response = await api.post('/auth/register/athlete', data);
  return response.data;
};

export const useRegisterAthlete = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerAthleteRequest,
    onSuccess: () => {
      navigate('/login');
    },
  });
};
