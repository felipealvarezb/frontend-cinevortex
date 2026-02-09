/* ==========================================
   PURCHASES API - CineVortex
   Servicios de gestión de compras y tickets
   ========================================== */

import { apiCore } from './axios.config';
import type {
  PurchaseResponse,
  CreatePurchaseRequest,
  TicketResponse,
} from '@/types';

/**
 * Crea una nueva compra (requiere autenticación)
 * @param purchaseData - Datos de la compra
 * @returns Compra creada
 */
export const createPurchase = async (
  purchaseData: CreatePurchaseRequest
): Promise<PurchaseResponse> => {
  const response = await apiCore.post<PurchaseResponse>('/purchases', purchaseData);
  return response.data;
};

/**
 * Obtiene una compra por ID
 * @param id - ID de la compra
 * @returns Compra encontrada
 */
export const getPurchaseById = async (id: number): Promise<PurchaseResponse> => {
  const response = await apiCore.get<PurchaseResponse>(`/purchases/${id}`);
  return response.data;
};

/**
 * Obtiene todas las compras de un usuario
 * @param userId - ID del usuario
 * @returns Lista de compras del usuario
 */
export const getPurchasesByUser = async (userId: number): Promise<PurchaseResponse[]> => {
  const response = await apiCore.get<PurchaseResponse[]>(`/purchases/user/${userId}`);
  return response.data;
};

/**
 * Obtiene todas las compras de una película
 * @param movieId - ID de la película
 * @returns Lista de compras de la película
 */
export const getPurchasesByMovie = async (movieId: number): Promise<PurchaseResponse[]> => {
  const response = await apiCore.get<PurchaseResponse[]>(`/purchases/movie/${movieId}`);
  return response.data;
};

/**
 * Obtiene los tickets de una compra
 * @param purchaseId - ID de la compra
 * @returns Lista de tickets de la compra
 */
export const getTicketsByPurchase = async (purchaseId: number): Promise<TicketResponse[]> => {
  const response = await apiCore.get<TicketResponse[]>(`/purchases/${purchaseId}/tickets`);
  return response.data;
};

/**
 * Obtiene todas las compras (para admin)
 * Nota: Este endpoint no está en la documentación, pero puede ser útil para el panel admin
 * Si no existe en el backend, se puede implementar obteniendo compras por película
 */
export const getAllPurchases = async (): Promise<PurchaseResponse[]> => {
  // Por ahora retornamos un array vacío
  // En producción, esto debería llamar a un endpoint específico del admin
  // o combinar múltiples llamadas
  return [];
};

export default {
  createPurchase,
  getPurchaseById,
  getPurchasesByUser,
  getPurchasesByMovie,
  getTicketsByPurchase,
  getAllPurchases,
};
