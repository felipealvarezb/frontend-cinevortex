/* ==========================================
   JWT UTILS - CineVortex
   Utilidades para manejo de tokens JWT
   ========================================== */

import { jwtDecode } from 'jwt-decode';
import type { JwtPayload } from '@/types/user.types';

/**
 * Decodifica un token JWT y retorna el payload
 * @param token - Token JWT a decodificar
 * @returns Payload del token o null si falla
 */
export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch (error) {
    console.error('Error decodificando token:', error);
    return null;
  }
};

/**
 * Verifica si un token JWT ha expirado
 * @param token - Token JWT a verificar
 * @returns true si el token está expirado, false en caso contrario
 */
export const isTokenExpired = (token: string): boolean => {
  try {
    const payload = decodeToken(token);
    if (!payload) return true;

    const now = Date.now() / 1000; // Convertir a segundos
    return payload.exp < now;
  } catch (error) {
    console.error('Error verificando expiración del token:', error);
    return true;
  }
};

/**
 * Obtiene el tiempo restante de un token en segundos
 * @param token - Token JWT
 * @returns Segundos restantes antes de expiración, 0 si ya expiró
 */
export const getTokenTimeRemaining = (token: string): number => {
  try {
    const payload = decodeToken(token);
    if (!payload) return 0;

    const now = Date.now() / 1000;
    const remaining = payload.exp - now;
    return remaining > 0 ? remaining : 0;
  } catch (error) {
    console.error('Error obteniendo tiempo restante del token:', error);
    return 0;
  }
};

/**
 * Extrae el userId del token JWT
 * @param token - Token JWT
 * @returns userId o null si no se puede extraer
 */
export const getUserIdFromToken = (token: string): number | null => {
  try {
    const payload = decodeToken(token);
    return payload?.userId || null;
  } catch (error) {
    console.error('Error extrayendo userId del token:', error);
    return null;
  }
};

/**
 * Extrae el email del token JWT
 * @param token - Token JWT
 * @returns email o null si no se puede extraer
 */
export const getEmailFromToken = (token: string): string | null => {
  try {
    const payload = decodeToken(token);
    return payload?.email || null;
  } catch (error) {
    console.error('Error extrayendo email del token:', error);
    return null;
  }
};

/**
 * Extrae el rol del token JWT
 * @param token - Token JWT
 * @returns rol o null si no se puede extraer
 */
export const getRoleFromToken = (token: string): string | null => {
  try {
    const payload = decodeToken(token);
    return payload?.role || null;
  } catch (error) {
    console.error('Error extrayendo rol del token:', error);
    return null;
  }
};

/**
 * Verifica si el token corresponde a un administrador
 * @param token - Token JWT
 * @returns true si es admin, false en caso contrario
 */
export const isAdminToken = (token: string): boolean => {
  try {
    const role = getRoleFromToken(token);
    return role === 'ADMIN';
  } catch (error) {
    console.error('Error verificando rol de admin:', error);
    return false;
  }
};

/**
 * Valida que el token sea válido y no esté expirado
 * @param token - Token JWT
 * @returns true si el token es válido, false en caso contrario
 */
export const isValidToken = (token: string): boolean => {
  if (!token || token.trim() === '') return false;
  if (isTokenExpired(token)) return false;
  return true;
};
