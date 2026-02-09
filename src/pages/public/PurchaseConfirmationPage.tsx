/* ==========================================
   PURCHASE CONFIRMATION PAGE - CineVortex
   Página de confirmación de compra con tickets
   ========================================== */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';
import { purchasesApi, moviesApi } from '@/api';
import type { PurchaseResponse, TicketResponse, MovieResponse } from '@/types';
import { Spinner, ErrorMessage } from '@/components/common';
import { TicketCard } from '@/components/purchases/TicketCard';
import { formatCurrency, formatDateTime } from '@/utils/format.utils';
import { ROUTES } from '@/utils/constants';

/**
 * Página de confirmación de compra
 */
export const PurchaseConfirmationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [purchase, setPurchase] = useState<PurchaseResponse | null>(null);
  const [tickets, setTickets] = useState<TicketResponse[]>([]);
  const [movie, setMovie] = useState<MovieResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carga la información de la compra
   */
  useEffect(() => {
    const loadPurchaseData = async () => {
      if (!id) return;

      try {
        setLoading(true);

        // Cargar compra
        const purchaseData = await purchasesApi.getPurchaseById(Number(id));
        setPurchase(purchaseData);

        // Cargar tickets
        const ticketsData = await purchasesApi.getTicketsByPurchase(Number(id));
        setTickets(ticketsData);

        // Cargar película
        const movieData = await moviesApi.getMovieById(purchaseData.movieId);
        setMovie(movieData);
      } catch (err) {
        console.error('Error cargando información:', err);
        setError('Error al cargar la información de la compra');
      } finally {
        setLoading(false);
      }
    };

    loadPurchaseData();
  }, [id]);

  if (loading) return <Spinner fullScreen message="Cargando tus entradas..." />;
  if (error || !purchase) return <ErrorMessage message={error || 'Compra no encontrada'} />;

  return (
    <div className="container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header de confirmación */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--cinema-red)',
            marginBottom: '1rem',
          }}
        >
          <i className="pi pi-check" style={{ fontSize: '3rem', color: 'white' }} />
        </div>
        <h1 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>
          ¡Compra Exitosa!
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
          Tu compra ha sido procesada correctamente. Aquí están tus entradas.
        </p>
      </div>

      {/* Resumen de la compra */}
      <Card title="Resumen de Compra" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Película:</strong>
            </p>
            <p style={{ color: '#e5e7eb', fontSize: '1.1rem' }}>{movie?.title || 'Cargando...'}</p>
          </div>

          <div>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Número de Compra:</strong>
            </p>
            <p style={{ color: '#e5e7eb' }}>#{purchase.id}</p>
          </div>

          <div>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Fecha de Compra:</strong>
            </p>
            <p style={{ color: '#e5e7eb' }}>{formatDateTime(purchase.purchaseDate)}</p>
          </div>

          <div>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Cantidad de Entradas:</strong>
            </p>
            <p style={{ color: '#e5e7eb', fontSize: '1.3rem', fontWeight: 'bold' }}>
              {purchase.totalTickets}
            </p>
          </div>

          <div>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Total Pagado:</strong>
            </p>
            <p style={{ color: 'var(--cinema-gold)', fontSize: '1.5rem', fontWeight: 'bold' }}>
              {formatCurrency(purchase.totalAmount)}
            </p>
          </div>

          <div>
            <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              <strong>Estado:</strong>
            </p>
            <p style={{ color: '#10B981', fontSize: '1.1rem', fontWeight: 'bold' }}>
              {purchase.status === 'CONFIRMED' ? 'Confirmada' : purchase.status}
            </p>
          </div>
        </div>
      </Card>

      {/* Tickets */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--cinema-gold)', marginBottom: '1.5rem' }}>
          <i className="pi pi-ticket" style={{ marginRight: '0.5rem' }} />
          Tus Entradas ({tickets.length})
        </h2>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {tickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} movieTitle={movie?.title} />
          ))}
        </div>
      </div>

      <Divider />

      {/* Instrucciones */}
      <Card title="Instrucciones Importantes" style={{ marginBottom: '2rem', backgroundColor: 'var(--cinema-dark-light)' }}>
        <ul style={{ color: '#e5e7eb', lineHeight: 2 }}>
          <li>
            <i className="pi pi-info-circle" style={{ marginRight: '0.5rem', color: 'var(--cinema-gold)' }} />
            Presenta el código QR de cada entrada en la taquilla del cine
          </li>
          <li>
            <i className="pi pi-clock" style={{ marginRight: '0.5rem', color: 'var(--cinema-gold)' }} />
            Llega al menos 15 minutos antes de la función
          </li>
          <li>
            <i className="pi pi-mobile" style={{ marginRight: '0.5rem', color: 'var(--cinema-gold)' }} />
            Puedes guardar o imprimir estas entradas
          </li>
          <li>
            <i className="pi pi-eye" style={{ marginRight: '0.5rem', color: 'var(--cinema-gold)' }} />
            Puedes ver tus entradas en cualquier momento desde "Mis Compras"
          </li>
        </ul>
      </Card>

      {/* Botones de acción */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button
          label="Ver Mis Compras"
          icon="pi pi-shopping-cart"
          onClick={() => navigate(ROUTES.PURCHASES)}
          style={{
            backgroundColor: 'var(--cinema-red)',
            border: 'none',
          }}
        />
        <Button
          label="Volver al Catálogo"
          icon="pi pi-video"
          onClick={() => navigate(ROUTES.MOVIES)}
          className="p-button-outlined"
        />
        <Button
          label="Imprimir Entradas"
          icon="pi pi-print"
          onClick={() => window.print()}
          className="p-button-outlined"
        />
      </div>
    </div>
  );
};

export default PurchaseConfirmationPage;
