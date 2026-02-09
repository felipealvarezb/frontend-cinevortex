/* ==========================================
   AXIOS CONFIG - CineVortex
   Configuración de clientes HTTP con interceptores
   ========================================== */

import axios from 'axios';
import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import toast from 'react-hot-toast';
import { API_URLS, STORAGE_KEYS, ERROR_MESSAGES, TIMEOUTS } from '@/utils/constants';
import { isTokenExpired } from '@/utils/jwt.utils';
import type { HttpStatus } from '@/types';

/**
 * Cliente Axios para el Microservicio de Usuarios (MS-USERS)
 */
export const apiUsers: AxiosInstance = axios.create({
  baseURL: API_URLS.USERS,
  timeout: TIMEOUTS.REQUEST,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Cliente Axios para el Microservicio Core (MS-CORE)
 */
export const apiCore: AxiosInstance = axios.create({
  baseURL: API_URLS.CORE,
  timeout: TIMEOUTS.REQUEST,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Interceptor de Request - Agrega el token JWT a las peticiones
 */
const requestInterceptor = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

  if (token) {
    // Verificar si el token está expirado
    if (isTokenExpired(token)) {
      // Limpiar storage y redirigir a login
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      window.location.href = '/';
      throw new axios.Cancel('Token expirado');
    }

    // Agregar token al header
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};

/**
 * Interceptor de Request Error
 */
const requestErrorInterceptor = (error: AxiosError): Promise<AxiosError> => {
  console.error('Error en request:', error);
  return Promise.reject(error);
};

/**
 * Interceptor de Response - Maneja respuestas exitosas
 */
const responseInterceptor = (response: any) => {
  return response;
};

/**
 * Interceptor de Response Error - Maneja errores de respuesta
 */
const responseErrorInterceptor = (error: AxiosError): Promise<AxiosError> => {
  if (!error.response) {
    // Error de red o timeout
    toast.error(ERROR_MESSAGES.NETWORK);
    return Promise.reject(error);
  }

  const status = error.response.status;

  switch (status) {
    case HttpStatus.BAD_REQUEST:
      // Error de validación - el componente manejará el mensaje específico
      console.error('Error de validación:', error.response.data);
      break;

    case HttpStatus.UNAUTHORIZED:
      // Token inválido o expirado
      toast.error(ERROR_MESSAGES.UNAUTHORIZED);
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      // Redirigir a home después de un delay
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
      break;

    case HttpStatus.FORBIDDEN:
      // Sin permisos
      toast.error(ERROR_MESSAGES.FORBIDDEN);
      break;

    case HttpStatus.NOT_FOUND:
      // Recurso no encontrado
      toast.error(ERROR_MESSAGES.NOT_FOUND);
      break;

    case HttpStatus.INTERNAL_SERVER_ERROR:
      // Error del servidor
      toast.error(ERROR_MESSAGES.SERVER_ERROR);
      break;

    default:
      // Error desconocido
      toast.error(ERROR_MESSAGES.UNKNOWN);
      break;
  }

  return Promise.reject(error);
};

/**
 * Configurar interceptores para apiUsers
 */
apiUsers.interceptors.request.use(requestInterceptor, requestErrorInterceptor);
apiUsers.interceptors.response.use(responseInterceptor, responseErrorInterceptor);

/**
 * Configurar interceptores para apiCore
 */
apiCore.interceptors.request.use(requestInterceptor, requestErrorInterceptor);
apiCore.interceptors.response.use(responseInterceptor, responseErrorInterceptor);

/**
 * Función auxiliar para manejar errores de API de forma consistente
 * @param error - Error de Axios
 * @returns Mensaje de error formateado
 */
export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return ERROR_MESSAGES.NETWORK;
    }

    const status = error.response.status;
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return ERROR_MESSAGES.VALIDATION;
      case HttpStatus.UNAUTHORIZED:
        return ERROR_MESSAGES.UNAUTHORIZED;
      case HttpStatus.FORBIDDEN:
        return ERROR_MESSAGES.FORBIDDEN;
      case HttpStatus.NOT_FOUND:
        return ERROR_MESSAGES.NOT_FOUND;
      case HttpStatus.INTERNAL_SERVER_ERROR:
        return ERROR_MESSAGES.SERVER_ERROR;
      default:
        return ERROR_MESSAGES.UNKNOWN;
    }
  }

  return ERROR_MESSAGES.UNKNOWN;
};

/**
 * Función para realizar peticiones GET con manejo de errores
 */
export const get = async <T>(
  client: AxiosInstance,
  url: string,
  params?: any
): Promise<T> => {
  try {
    const response = await client.get<T>(url, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Función para realizar peticiones POST con manejo de errores
 */
export const post = async <T>(
  client: AxiosInstance,
  url: string,
  data?: any
): Promise<T> => {
  try {
    const response = await client.post<T>(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Función para realizar peticiones PUT con manejo de errores
 */
export const put = async <T>(
  client: AxiosInstance,
  url: string,
  data?: any
): Promise<T> => {
  try {
    const response = await client.put<T>(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Función para realizar peticiones DELETE con manejo de errores
 */
export const del = async <T>(
  client: AxiosInstance,
  url: string
): Promise<T> => {
  try {
    const response = await client.delete<T>(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default { apiUsers, apiCore, handleApiError, get, post, put, del };
