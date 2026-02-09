/* ==========================================
   ADMIN ROUTE COMPONENT - CineVortex
   Componente de ruta protegida para administradores
   ========================================== */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { Spinner, ErrorMessage } from '@/components/common';
import { ROUTES } from '@/utils/constants';

interface AdminRouteProps {
  children: React.ReactNode;
}

/**
 * Componente que protege rutas que requieren rol de administrador
 * Si el usuario no está autenticado, redirige a login
 * Si está autenticado pero no es admin, muestra mensaje de acceso denegado
 */
export const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  // Mostrar spinner mientras se verifica la autenticación
  if (loading) {
    return <Spinner fullScreen message="Verificando permisos..." />;
  }

  // Si no está autenticado, redirigir a login
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  // Si está autenticado pero no es admin, mostrar mensaje de error
  if (!isAdmin) {
    return (
      <div style={{ padding: '2rem', maxWidth: '600px', margin: '4rem auto' }}>
        <ErrorMessage 
          message="No tienes permisos para acceder a esta página. Esta área es solo para administradores."
        />
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <a 
            href={ROUTES.HOME}
            style={{ 
              color: 'var(--cinema-gold)', 
              textDecoration: 'underline',
              fontSize: '1.1rem'
            }}
          >
            Volver al inicio
          </a>
        </div>
      </div>
    );
  }

  // Usuario es admin, mostrar el contenido
  return <>{children}</>;
};

export default AdminRoute;
