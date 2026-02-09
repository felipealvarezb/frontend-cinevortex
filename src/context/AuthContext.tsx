/* ==========================================
   AUTH CONTEXT - CineVortex
   Contexto global de autenticación
   ========================================== */

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import toast from 'react-hot-toast';
import { UserRole } from '@/types';
import type {
  AuthContextType,
  UserResponse,
  LoginRequest,
  RegisterRequest,
} from '@/types';
import { authApi, usersApi } from '@/api';
import { STORAGE_KEYS, SUCCESS_MESSAGES } from '@/utils/constants';
import { decodeToken, isValidToken } from '@/utils/jwt.utils';

/**
 * Contexto de autenticación
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Props del proveedor de autenticación
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Proveedor del contexto de autenticación
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  /**
   * Inicializa el estado de autenticación desde localStorage
   */
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);
        const storedUser = localStorage.getItem(STORAGE_KEYS.USER);

        if (storedToken && isValidToken(storedToken)) {
          setToken(storedToken);

          if (storedUser) {
            try {
              setUser(JSON.parse(storedUser));
            } catch (parseError) {
              console.error('Error parsing stored user:', parseError);
              localStorage.removeItem(STORAGE_KEYS.USER);
            }
          } else {
            // Si no hay usuario guardado, intentar obtenerlo del backend
            try {
              const payload = decodeToken(storedToken);
              if (payload?.userId) {
                const userData = await usersApi.getUserById(payload.userId);
                setUser(userData);
                localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
              }
            } catch (userError) {
              console.error('Error fetching user data:', userError);
              // No bloqueamos el render, solo limpiamos
              localStorage.removeItem(STORAGE_KEYS.TOKEN);
              localStorage.removeItem(STORAGE_KEYS.USER);
              setToken(null);
            }
          }
        } else {
          // Token inválido o expirado
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
        }
      } catch (error) {
        console.error('Error inicializando autenticación:', error);
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        setToken(null);
        setUser(null);
      } finally {
        // SIEMPRE terminamos el loading para no bloquear el render
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * Función de login
   */
  const login = async (email: string, password: string): Promise<void> => {
    try {
      const credentials: LoginRequest = { email, password };
      const response = await authApi.login(credentials);

      // Guardar token
      setToken(response.token);
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.token);

      // Obtener información del usuario
      const payload = decodeToken(response.token);
      if (payload?.userId) {
        const userData = await usersApi.getUserById(payload.userId);
        setUser(userData);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
      }

      toast.success(SUCCESS_MESSAGES.LOGIN);
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  };

  /**
   * Función de registro
   */
  const register = async (data: RegisterRequest): Promise<void> => {
    try {
      await authApi.register(data);
      toast.success(SUCCESS_MESSAGES.REGISTER);
    } catch (error) {
      console.error('Error en registro:', error);
      throw error;
    }
  };

  /**
   * Función de logout
   */
  const logout = (): void => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    toast.success(SUCCESS_MESSAGES.LOGOUT);
  };

  /**
   * Refresca la información del usuario
   */
  const refreshUser = async (): Promise<void> => {
    try {
      if (user?.id) {
        const userData = await usersApi.getUserById(user.id);
        setUser(userData);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
      }
    } catch (error) {
      console.error('Error refrescando usuario:', error);
      throw error;
    }
  };

  /**
   * Computed values
   */
  const isAuthenticated = !!token && !!user;
  const isAdmin = user?.role === UserRole.ADMIN;

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated,
    isAdmin,
    loading,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
