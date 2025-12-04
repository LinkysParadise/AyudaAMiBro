import { z } from 'zod';

export const clubSchema = z.object({
  nombre: z.string().min(2, 'El nombre es requerido'),
  ciudad: z.string().min(2, 'La ciudad es requerida'),
  descripcion: z.string().optional(),
});

export type ClubFormData = z.infer<typeof clubSchema>;
