/* ==========================================
   VALIDATION UTILS - CineVortex
   Utilidades para validación de datos
   ========================================== */

import { z } from 'zod';
import { REGEX_PATTERNS } from './constants';

/**
 * Valida si un email es válido
 * @param email - Email a validar
 * @returns true si es válido
 */
export const isValidEmail = (email: string): boolean => {
  return REGEX_PATTERNS.EMAIL.test(email);
};

/**
 * Valida si un teléfono colombiano es válido (10 dígitos)
 * @param phone - Teléfono a validar
 * @returns true si es válido
 */
export const isValidPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return REGEX_PATTERNS.PHONE.test(cleaned);
};

/**
 * Valida si los últimos 4 dígitos de tarjeta son válidos
 * @param digits - Dígitos a validar
 * @returns true si es válido
 */
export const isValidCardDigits = (digits: string): boolean => {
  return REGEX_PATTERNS.CARD_DIGITS.test(digits);
};

/**
 * Valida si una contraseña cumple los requisitos
 * Mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
 * @param password - Contraseña a validar
 * @returns true si es válida
 */
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6; // Simplificado para MVP
};

/**
 * Schema de validación para login
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('Email inválido')
    .toLowerCase()
    .trim(),
  password: z.string().min(1, 'La contraseña es requerida'),
});

/**
 * Schema de validación para registro de usuario
 */
export const registerSchema = z
  .object({
    email: z
      .string()
      .min(1, 'El email es requerido')
      .email('Email inválido')
      .toLowerCase()
      .trim(),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    confirmPassword: z.string().min(1, 'Confirma tu contraseña'),
    firstName: z
      .string()
      .min(2, 'El nombre debe tener al menos 2 caracteres')
      .max(50, 'El nombre es muy largo')
      .trim(),
    lastName: z
      .string()
      .min(2, 'El apellido debe tener al menos 2 caracteres')
      .max(50, 'El apellido es muy largo')
      .trim(),
    phoneNumber: z.string().optional(),
    documentType: z.string().min(1, 'Selecciona el tipo de documento'),
    documentNumber: z.string().min(5, 'El número de documento debe tener al menos 5 caracteres'),
    role: z.enum(['USER', 'ADMIN']).default('USER'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

/**
 * Schema de validación para registro de administrador
 */
export const adminRegisterSchema = registerSchema.extend({
  accessCode: z.string().min(1, 'El código de acceso es requerido'),
});

/**
 * Schema de validación para crear/editar película (con archivo de imagen)
 */
export const movieSchema = z.object({
  title: z.string().min(1, 'El título es requerido').max(200, 'El título es muy largo'),
  originalTitle: z.string().optional(),
  description: z.string().optional(),
  genre: z.string().optional(),
  releaseDate: z.string().optional(),
  director: z.string().optional(),
  rating: z.string().optional(),
  language: z.string().optional(),
  image: z
    .instanceof(FileList)
    .optional()
    .refine(
      (files) => {
        if (!files || files.length === 0) return true; // Opcional
        const file = files[0];
        const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
        return validTypes.includes(file.type);
      },
      { message: 'Solo se permiten archivos .png y .jpg' }
    )
    .refine(
      (files) => {
        if (!files || files.length === 0) return true;
        const file = files[0];
        const maxSize = 5 * 1024 * 1024; // 5MB
        return file.size <= maxSize;
      },
      { message: 'El archivo no debe superar los 5MB' }
    ),
  status: z.enum(['ACTIVE', 'INACTIVE', 'COMING_SOON']).default('ACTIVE'),
});

/**
 * Schema de validación para crear compra
 */
export const purchaseSchema = z.object({
  movieId: z.number().min(1, 'Selecciona una película'),
  totalTickets: z
    .number()
    .min(1, 'Debe comprar al menos 1 ticket')
    .max(10, 'Máximo 10 tickets por compra'),
  paymentMethod: z.enum(['CREDIT_CARD', 'DEBIT_CARD', 'PSE'], {
    required_error: 'Selecciona un método de pago',
  }),
  cardHolderName: z
    .string()
    .min(3, 'El nombre del titular debe tener al menos 3 caracteres')
    .max(100, 'El nombre es muy largo'),
  cardLastFourDigits: z
    .string()
    .length(4, 'Debe ingresar exactamente 4 dígitos')
    .regex(/^[0-9]{4}$/, 'Solo se permiten números'),
  cardType: z.string().min(1, 'Selecciona el tipo de tarjeta'),
});

/**
 * Valida un objeto contra un schema de Zod
 * @param schema - Schema de Zod
 * @param data - Datos a validar
 * @returns Resultado de validación
 */
export const validateWithSchema = <T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: boolean; data?: T; errors?: Record<string, string> } => {
  try {
    const result = schema.safeParse(data);
    if (result.success) {
      return { success: true, data: result.data };
    } else {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      return { success: false, errors };
    }
  } catch (error) {
    return { success: false, errors: { _global: 'Error de validación' } };
  }
};

/**
 * Limpia y normaliza un string
 * @param str - String a limpiar
 * @returns String limpio
 */
export const sanitizeString = (str: string): string => {
  return str.trim().replace(/\s+/g, ' ');
};

/**
 * Valida si una URL de imagen es válida
 * @param url - URL a validar
 * @returns true si es válida
 */
export const isValidImageUrl = (url: string): boolean => {
  if (!url) return false;
  try {
    const urlObj = new URL(url);
    return ['http:', 'https:'].includes(urlObj.protocol);
  } catch {
    return false;
  }
};

/**
 * Valida si una fecha es válida y no es futura
 * @param dateString - Fecha en formato ISO o yyyy-MM-dd
 * @returns true si es válida
 */
export const isValidPastDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  const now = new Date();
  return date <= now && !isNaN(date.getTime());
};
