/* ==========================================
   API TYPES - CineVortex
   Tipos genéricos para manejo de API
   ========================================== */

/**
 * Códigos de estado HTTP más comunes
 */
export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

/**
 * Respuesta genérica de error de la API
 */
export interface ApiError {
  status: number;
  message: string;
  timestamp?: string;
  path?: string;
}

/**
 * Respuesta paginada genérica (para futuras implementaciones)
 */
export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

/**
 * Parámetros de paginación
 */
export interface PaginationParams {
  page?: number;
  size?: number;
  sort?: string;
}

/**
 * Estado de carga de datos
 */
export interface LoadingState {
  loading: boolean;
  error: string | null;
}

/**
 * Respuesta genérica de la API con datos
 */
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

/**
 * Configuración de interceptor de Axios
 */
export interface AxiosInterceptorConfig {
  onRequest?: (config: any) => any;
  onRequestError?: (error: any) => any;
  onResponse?: (response: any) => any;
  onResponseError?: (error: any) => any;
}

/**
 * Opciones de petición HTTP
 */
export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, any>;
  signal?: AbortSignal;
}

/**
 * Tipo para errores de validación del formulario
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Respuesta de validación del backend
 */
export interface ValidationResponse {
  errors: ValidationError[];
  timestamp: string;
}
