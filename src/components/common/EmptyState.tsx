/* ==========================================
   EMPTY STATE COMPONENT - CineVortex
   Componente para estados vacíos
   ========================================== */

import React from 'react';

interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * Componente de estado vacío
 */
export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, message, action }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        textAlign: 'center',
      }}
    >
      {icon && (
        <i
          className={icon}
          style={{
            fontSize: '4rem',
            color: 'var(--cinema-gold)',
            marginBottom: '1.5rem',
          }}
        />
      )}
      <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>{title}</h3>
      {message && (
        <p style={{ color: '#9ca3af', marginBottom: '1.5rem', maxWidth: '400px' }}>{message}</p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: 'var(--cinema-red)',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
