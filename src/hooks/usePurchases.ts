/* ==========================================
   USE PURCHASES HOOK - CineVortex
   Hook para gestión de compras
   ========================================== */

import { useState, useCallback } from 'react';
import type { PurchaseResponse, CreatePurchaseRequest, TicketResponse } from '@/types';
import { purchasesApi } from '@/api';

interface UsePurchasesResult {
  purchases: PurchaseResponse[];
  loading: boolean;
  error: string | null;
  createPurchase: (data: CreatePurchaseRequest) => Promise<PurchaseResponse | null>;
  getPurchasesByUser: (userId: number) => Promise<void>;
  getTickets: (purchaseId: number) => Promise<TicketResponse[]>;
}

/**
 * Hook personalizado para gestionar compras
 * @returns Estado y funciones para gestionar compras
 */
export const usePurchases = (): UsePurchasesResult => {
  const [purchases, setPurchases] = useState<PurchaseResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Crea una nueva compra
   */
  const createPurchase = useCallback(
    async (data: CreatePurchaseRequest): Promise<PurchaseResponse | null> => {
      try {
        setLoading(true);
        setError(null);
        const purchase = await purchasesApi.createPurchase(data);
        return purchase;
      } catch (err) {
        console.error('Error creando compra:', err);
        setError('Error al crear la compra');
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Obtiene las compras de un usuario
   */
  const getPurchasesByUser = useCallback(async (userId: number): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const data = await purchasesApi.getPurchasesByUser(userId);
      setPurchases(data);
    } catch (err) {
      console.error('Error obteniendo compras:', err);
      setError('Error al cargar las compras');
      setPurchases([]);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Obtiene los tickets de una compra
   */
  const getTickets = useCallback(async (purchaseId: number): Promise<TicketResponse[]> => {
    try {
      const tickets = await purchasesApi.getTicketsByPurchase(purchaseId);
      return tickets;
    } catch (err) {
      console.error('Error obteniendo tickets:', err);
      return [];
    }
  }, []);

  return {
    purchases,
    loading,
    error,
    createPurchase,
    getPurchasesByUser,
    getTickets,
  };
};

export default usePurchases;
