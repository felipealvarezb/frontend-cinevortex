/* ==========================================
   SPINNER COMPONENT - CineVortex
   Componente de carga/loading
   ========================================== */

import React from 'react';
import { ProgressSpinner } from 'primereact/progressspinner';

interface SpinnerProps {
  size?: string;
  fullScreen?: boolean;
  message?: string;
}

/**
 * Componente de spinner/loading
 */
export const Spinner: React.FC<SpinnerProps> = ({
  size = '50px',
  fullScreen = false,
  message,
}) => {
  if (fullScreen) {
    return (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          zIndex: 9999,
        }}
      >
        <ProgressSpinner
          style={{ width: size, height: size }}
          strokeWidth="4"
          animationDuration="1s"
        />
        {message && (
          <p style={{ color: 'var(--cinema-gold)', marginTop: '1rem', fontSize: '1.1rem' }}>
            {message}
          </p>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
      <ProgressSpinner
        style={{ width: size, height: size }}
        strokeWidth="4"
        animationDuration="1s"
      />
      {message && (
        <p style={{ color: 'var(--cinema-gold)', marginTop: '1rem' }}>{message}</p>
      )}
    </div>
  );
};

export default Spinner;
