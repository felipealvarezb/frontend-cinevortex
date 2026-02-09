/* ==========================================
   ERROR MESSAGE COMPONENT - CineVortex
   Componente para mostrar mensajes de error
   ========================================== */

import React from 'react';
import { Message } from 'primereact/message';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

/**
 * Componente de mensaje de error
 */
export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Message
        severity="error"
        text={message}
        style={{ width: '100%', justifyContent: 'center' }}
      />
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            marginTop: '1rem',
            padding: '0.75rem 1.5rem',
            backgroundColor: 'var(--cinema-red)',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          Reintentar
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
