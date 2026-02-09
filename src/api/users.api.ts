/* ==========================================
   USERS API - CineVortex
   Servicios de gestión de usuarios
   ========================================== */

import { apiUsers } from './axios.config';
import type { UserResponse } from '@/types';

/**
 * Obtiene un usuario por ID
 * @param id - ID del usuario
 * @returns Usuario encontrado
 */
export const getUserById = async (id: number): Promise<UserResponse> => {
  const response = await apiUsers.get<UserResponse>(`/users/${id}`);
  return response.data;
};

/**
 * Obtiene un usuario por email
 * @param email - Email del usuario
 * @returns Usuario encontrado
 */
export const getUserByEmail = async (email: string): Promise<UserResponse> => {
  const response = await apiUsers.get<UserResponse>(`/users/email/${email}`);
  return response.data;
};

/**
 * Obtiene todos los usuarios (requiere autenticación)
 * @returns Lista de usuarios
 */
export const getAllUsers = async (): Promise<UserResponse[]> => {
  const response = await apiUsers.get<UserResponse[]>('/users');
  return response.data;
};

/**
 * Desactiva un usuario (requiere autenticación)
 * @param id - ID del usuario a desactivar
 */
export const deactivateUser = async (id: number): Promise<void> => {
  await apiUsers.delete(`/users/${id}`);
};

/**
 * Obtiene todos los usuarios (solo ADMIN)
 * @returns Lista de todos los usuarios
 */
export const getAllUsersAdmin = async (): Promise<UserResponse[]> => {
  const response = await apiUsers.get<UserResponse[]>('/admin/users');
  return response.data;
};

/**
 * Desactiva un usuario (solo ADMIN)
 * @param id - ID del usuario a desactivar
 */
export const deactivateUserAdmin = async (id: number): Promise<void> => {
  await apiUsers.put(`/admin/users/${id}/deactivate`);
};

export default {
  getUserById,
  getUserByEmail,
  getAllUsers,
  deactivateUser,
  getAllUsersAdmin,
  deactivateUserAdmin,
};
