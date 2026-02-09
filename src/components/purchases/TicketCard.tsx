/* ==========================================
   TICKET CARD COMPONENT - CineVortex
   Componente de ticket con QR code
   ========================================== */

import React from 'react';
import { Card } from 'primereact/card';
import { Tag } from 'primereact/tag';
import { Divider } from 'primereact/divider';
import QRCode from 'react-qr-code';
import type { TicketResponse } from '@/types';
import { formatDateTime } from '@/utils/format.utils';

interface TicketCardProps {
  ticket: TicketResponse;
  movieTitle?: string;
}

/**
 * Componente de tarjeta de ticket con QR
 */
export const TicketCard: React.FC<TicketCardProps> = ({ ticket, movieTitle }) => {
  /**
   * Obtiene la severidad del tag según el estado
   */
  const getStatusSeverity = (status: string) => {
    switch (status) {
      case 'VALID':
        return 'success';
      case 'USED':
        return 'warning';
      case 'CANCELLED':
        return 'danger';
      default:
        return 'info';
    }
  };

  /**
   * Obtiene el label del estado en español
   */
  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'VALID':
        return 'Válido';
      case 'USED':
        return 'Usado';
      case 'CANCELLED':
        return 'Cancelado';
      default:
        return status;
    }
  };

  return (
    <Card
      style={{
        backgroundColor: 'var(--cinema-dark-light)',
        border: '2px solid var(--cinema-gold)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ color: 'var(--cinema-gold)', margin: 0 }}>
          <i className="pi pi-ticket" style={{ marginRight: '0.5rem' }} />
          Entrada #{ticket.ticketNumber}
        </h3>
        <Tag value={getStatusLabel(ticket.status)} severity={getStatusSeverity(ticket.status)} />
      </div>

      <Divider />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem' }}>
        {/* Información del ticket */}
        <div>
          {movieTitle && (
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                <strong>Película:</strong>
              </p>
              <p style={{ color: '#e5e7eb', fontSize: '1.1rem', fontWeight: 'bold' }}>{movieTitle}</p>
            </div>
          )}

          <div style={{ marginBottom: '0.75rem' }}>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Asiento:</strong>
            </p>
            <p style={{ color: '#e5e7eb' }}>{ticket.seatNumber}</p>
          </div>

          <div style={{ marginBottom: '0.75rem' }}>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Fecha de emisión:</strong>
            </p>
            <p style={{ color: '#e5e7eb' }}>{formatDateTime(ticket.createdAt)}</p>
          </div>

          <div>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Código QR:</strong>
            </p>
            <p style={{ color: '#e5e7eb', fontSize: '0.85rem', fontFamily: 'monospace' }}>
              {ticket.qrCode}
            </p>
          </div>
        </div>

        {/* QR Code */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            backgroundColor: 'white',
            borderRadius: '8px',
          }}
        >
          <QRCode
            value={ticket.qrCode}
            size={180}
            level="H"
            style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
          />
        </div>
      </div>

      {ticket.status === 'VALID' && (
        <Message
          severity="success"
          text="Este ticket es válido. Presenta el código QR en la entrada del cine."
          style={{ marginTop: '1rem' }}
        />
      )}
    </Card>
  );
};

export default TicketCard;

// Importar Message que faltaba
import { Message } from 'primereact/message';
