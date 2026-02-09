/* ==========================================
   AUTH API - CineVortex
   Servicios de autenticación
   ========================================== */

import { apiUsers } from './axios.config';
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  UserResponse,
} from '@/types';

/**
 * Servicio de login
 * @param credentials - Credenciales de usuario (email, password)
 * @returns Respuesta con token JWT
 */
export const login = async (credentials: LoginRequest): Promise<AuthResponse> => {
  const response = await apiUsers.post<AuthResponse>('/auth/login', credentials);
  return response.data;
};

/**
 * Servicio de registro de usuario
 * @param userData - Datos del usuario a registrar
 * @returns Usuario registrado
 */
export const register = async (userData: RegisterRequest): Promise<UserResponse> => {
  const response = await apiUsers.post<UserResponse>('/users/register', userData);
  return response.data;
};

/**
 * Valida un token JWT
 * @param token - Token a validar
 * @returns true si el token es válido
 */
export const validateToken = async (token: string): Promise<boolean> => {
  try {
    const response = await apiUsers.post<boolean>(`/auth/validate?token=${token}`);
    return response.data;
  } catch (error) {
    return false;
  }
};

export default {
  login,
  register,
  validateToken,
};
