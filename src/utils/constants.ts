/* ==========================================
   CONSTANTS - CineVortex
   Constantes globales de la aplicación
   ========================================== */

/**
 * URLs de los microservicios
 */
export const API_URLS = {
  USERS: import.meta.env.VITE_API_USERS_URL || 'http://localhost:8082/api',
  CORE: import.meta.env.VITE_API_CORE_URL || 'http://localhost:8085/api',
} as const;

/**
 * Código de acceso para registro de administradores
 */
export const ADMIN_REGISTER_CODE = import.meta.env.VITE_ADMIN_REGISTER_CODE || 'CINEVORTEX2026';

/**
 * Precio fijo de ticket en COP
 */
export const TICKET_PRICE = Number(import.meta.env.VITE_TICKET_PRICE) || 15000;

/**
 * Claves de localStorage
 */
export const STORAGE_KEYS = {
  TOKEN: 'cinevortex_token',
  USER: 'cinevortex_user',
  THEME: 'cinevortex_theme',
} as const;

/**
 * Tiempos de expiración (en milisegundos)
 */
export const TIMEOUTS = {
  REQUEST: 30000, // 30 segundos
  DEBOUNCE: 500, // 500ms para búsquedas
  TOAST: 3000, // 3 segundos para notificaciones
} as const;

/**
 * Mensajes de error genéricos
 */
export const ERROR_MESSAGES = {
  NETWORK: 'Error de conexión. Por favor, verifica tu conexión a internet.',
  UNAUTHORIZED: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.',
  FORBIDDEN: 'No tienes permisos para realizar esta acción.',
  NOT_FOUND: 'El recurso solicitado no fue encontrado.',
  SERVER_ERROR: 'Error del servidor. Por favor, intenta más tarde.',
  VALIDATION: 'Por favor, verifica los datos ingresados.',
  UNKNOWN: 'Ha ocurrido un error inesperado.',
} as const;

/**
 * Mensajes de éxito
 */
export const SUCCESS_MESSAGES = {
  LOGIN: '¡Bienvenido de vuelta!',
  REGISTER: '¡Registro exitoso! Ya puedes iniciar sesión.',
  LOGOUT: 'Sesión cerrada correctamente.',
  PURCHASE: '¡Compra realizada exitosamente!',
  MOVIE_CREATED: 'Película creada exitosamente.',
  MOVIE_UPDATED: 'Película actualizada exitosamente.',
  MOVIE_DELETED: 'Película desactivada exitosamente.',
  USER_DEACTIVATED: 'Usuario desactivado exitosamente.',
} as const;

/**
 * Rutas de la aplicación
 */
export const ROUTES = {
  HOME: '/',
  MOVIES: '/movies',
  MOVIE_DETAIL: '/movies/:id',
  LOGIN: '/login',
  REGISTER: '/register',
  ADMIN_REGISTER: '/admin/register',
  PROFILE: '/profile',
  PURCHASES: '/purchases',
  TICKETS: '/tickets/:purchaseId',
  ADMIN: '/admin',
  ADMIN_MOVIES: '/admin/movies',
  ADMIN_USERS: '/admin/users',
  ADMIN_PURCHASES: '/admin/purchases',
} as const;

/**
 * Límites de paginación
 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 50,
} as const;

/**
 * Regex patterns para validación
 */
export const REGEX_PATTERNS = {
  EMAIL: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
  PHONE: /^[0-9]{10}$/,
  CARD_DIGITS: /^[0-9]{4}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/, // Min 8 chars, 1 uppercase, 1 lowercase, 1 number
} as const;

/**
 * Formatos de fecha
 */
export const DATE_FORMATS = {
  DISPLAY: 'dd/MM/yyyy',
  DISPLAY_TIME: 'dd/MM/yyyy HH:mm',
  API: 'yyyy-MM-dd',
  ISO: "yyyy-MM-dd'T'HH:mm:ss",
} as const;

/**
 * Géneros de películas disponibles
 */
export const MOVIE_GENRES = [
  'Action',
  'Comedy',
  'Drama',
  'Sci-Fi',
  'Horror',
  'Romance',
  'Thriller',
  'Adventure',
  'Fantasy',
  'Animation',
  'Documentary',
  'Crime',
  'Mystery',
  'War',
  'Musical',
] as const;

/**
 * Clasificaciones de edad
 */
export const MOVIE_RATINGS = [
  { label: 'Todo Público', value: 'G' },
  { label: 'Con Supervisión (+7)', value: 'PG' },
  { label: 'Mayores de 13', value: 'PG-13' },
  { label: 'Mayores de 18', value: 'R' },
  { label: 'Solo Adultos', value: 'NC-17' },
  { label: 'No Clasificado', value: 'NR' },
] as const;

/**
 * Métodos de pago
 */
export const PAYMENT_METHODS = [
  { label: 'Tarjeta de Crédito', value: 'CREDIT_CARD' },
  { label: 'Tarjeta de Débito', value: 'DEBIT_CARD' },
  { label: 'PSE', value: 'PSE' },
] as const;

/**
 * Tipos de tarjetas
 */
export const CARD_TYPES = ['Visa', 'Mastercard', 'American Express', 'Diners Club'] as const;

/**
 * Estados de película para filtros
 */
export const MOVIE_STATUS_OPTIONS = [
  { label: 'Todas', value: '' },
  { label: 'En Cartelera', value: 'ACTIVE' },
  { label: 'Próximamente', value: 'COMING_SOON' },
  { label: 'Inactivas', value: 'INACTIVE' },
] as const;

/**
 * Tipos de documento
 */
export const DOCUMENT_TYPES = [
  { label: 'Cédula de Ciudadanía', value: 'CC' },
  { label: 'Cédula de Extranjería', value: 'CE' },
  { label: 'Pasaporte', value: 'PA' },
  { label: 'Tarjeta de Identidad', value: 'TI' },
] as const;

/**
 * Mensajes de validación
 */
export const VALIDATION_MESSAGES = {
  REQUIRED: 'Este campo es obligatorio',
  EMAIL_INVALID: 'Ingresa un email válido',
  PHONE_INVALID: 'Ingresa un teléfono válido (10 dígitos)',
  PASSWORD_MIN: 'La contraseña debe tener al menos 8 caracteres',
  PASSWORD_MATCH: 'Las contraseñas no coinciden',
  ADMIN_CODE_INVALID: 'Código de administrador inválido',
} as const;
