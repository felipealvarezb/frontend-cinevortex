/* ==========================================
   PRIVATE ROUTE COMPONENT - CineVortex
   Componente de ruta protegida (requiere autenticación)
   ========================================== */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { Spinner } from '@/components/common';
import { ROUTES } from '@/utils/constants';

interface PrivateRouteProps {
  children: React.ReactNode;
}

/**
 * Componente que protege rutas que requieren autenticación
 * Si el usuario no está autenticado, redirige a login
 */
export const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Mostrar spinner mientras se verifica la autenticación
  if (loading) {
    return <Spinner fullScreen message="Verificando sesión..." />;
  }

  // Si no está autenticado, redirigir a login con la ubicación actual
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  // Usuario autenticado, mostrar el contenido
  return <>{children}</>;
};

export default PrivateRoute;
