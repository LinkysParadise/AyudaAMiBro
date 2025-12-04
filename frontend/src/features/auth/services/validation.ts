import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerTrainerSchema = z.object({
  nombre: z.string().min(2, 'El nombre es requerido'),
  email: z.string().email('Email no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  club_nombre: z.string().min(2, 'El nombre del club es requerido'),
});

export type RegisterTrainerFormData = z.infer<typeof registerTrainerSchema>;

export const registerAthleteSchema = z.object({
  nombre: z.string().min(2, 'El nombre es requerido'),
  email: z.string().email('Email no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  club_id: z.coerce.number().positive('Debes seleccionar un club'),
});

export type RegisterAthleteFormData = z.infer<typeof registerAthleteSchema>;
