/* ==========================================
   USER TYPES - CineVortex
   Tipos relacionados con usuarios y autenticación
   ========================================== */

/**
 * Roles de usuario en el sistema
 */
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

/**
 * Estados de usuario
 */
export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

/**
 * Tipos de documento
 */
export enum DocumentType {
  CC = 'CC',      // Cédula de Ciudadanía
  CE = 'CE',      // Cédula de Extranjería
  TI = 'TI',      // Tarjeta de Identidad
  PP = 'PP',      // Pasaporte
}

/**
 * Respuesta del backend al obtener información de usuario
 */
export interface UserResponse {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  documentType: string;
  documentNumber: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string; // ISO DateTime
  lastLogin: string | null; // ISO DateTime
}

/**
 * Respuesta del backend al hacer login
 */
export interface AuthResponse {
  token: string;
  type: 'Bearer';
  email: string;
}

/**
 * Request para login
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Request para registro de usuario
 */
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  documentType: string;
  documentNumber: string;
  role: UserRole;
}

/**
 * Payload decodificado del JWT
 */
export interface JwtPayload {
  userId: number;
  email: string;
  role: UserRole;
  sub: string; // subject (email)
  iat: number; // issued at
  exp: number; // expiration
}

/**
 * Contexto de autenticación
 */
export interface AuthContextType {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}
