import { z } from 'zod';

// Validação para registro 
export const registerSchema = z.object({
  name: z.string().min(3),
  email: z.string().email('Formato de e-mail inválido.'), 
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres.'),
});

// Validação para login
export const loginSchema = z.object({
  email: z.string().email('Formato de e-mail inválido.'),
  password: z.string().min(1, 'Senha é obrigatória.'),
});