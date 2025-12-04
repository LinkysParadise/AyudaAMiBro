import axios, { AxiosInstance } from 'axios';
import { supabase } from './supabase';

const BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8000';

let api: AxiosInstance | null = null;

export const initializeApi = async () => {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token || '';

    api = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
  } catch (error) {
    console.warn('Failed to get session for API:', error);
    // Create API without authentication
    api = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  return api;
};

export const getApi = (): AxiosInstance => {
  if (!api) {
    // Create a default API instance if not initialized
    api = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
  return api;
};

export const updateApiToken = async () => {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token || '';

    if (api) {
      api.defaults.headers.Authorization = token ? `Bearer ${token}` : '';
    }
  } catch (error) {
    console.warn('Failed to update API token:', error);
  }
};

// Types
export interface Club {
  id: number;
  nombre: string;
  ciudad: string;
  descripcion?: string;
  logo_url?: string;
  activo: boolean;
  usuario_id: string;
  fecha_creacion: string;
  fecha_actualizacion: string;
}

export interface Trainer {
  id: number;
  nombre: string;
  email: string;
  experiencia: number;
  especialidad: string;
  telefono?: string;
  activo: boolean;
  club_id: number;
  usuario_id: string;
  fecha_creacion: string;
}

export interface Player {
  id: number;
  nombre: string;
  edad: number;
  posicion: string;
  nivel: string;
  deficiencias?: string;
  activo: boolean;
  club_id: number;
  fecha_creacion: string;
}

export interface PlayerProgress {
  id: number;
  mejorias: string;
  porcentaje: number;
  fecha_evaluacion: string;
  observaciones?: string;
  jugador_id: number;
  entrenador_id: number;
  fecha_creacion: string;
}
