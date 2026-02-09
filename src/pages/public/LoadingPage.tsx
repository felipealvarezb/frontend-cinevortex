/* ==========================================
   LOADING PAGE - CineVortex
   Página de carga mientras se verifica la autenticación
   ========================================== */

import React from 'react';
import { Spinner } from '@/components/common';

/**
 * Página de carga inicial
 */
export const LoadingPage: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: 'var(--cinema-dark)',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            color: 'var(--cinema-gold)',
            fontSize: '3rem',
            marginBottom: '2rem',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
          }}
        >
          🎬 CineVortex
        </h1>
        <Spinner message="Cargando aplicación..." />
      </div>
    </div>
  );
};

export default LoadingPage;
