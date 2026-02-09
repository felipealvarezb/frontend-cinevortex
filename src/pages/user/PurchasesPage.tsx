/* ==========================================
   PURCHASES PAGE - CineVortex
   Página de historial de compras del usuario
   ========================================== */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { DataView } from 'primereact/dataview';
import { Tag } from 'primereact/tag';
import { Divider } from 'primereact/divider';
import { purchasesApi, moviesApi } from '@/api';
import { useAuth } from '@/hooks';
import type { PurchaseResponse, MovieResponse } from '@/types';
import { Spinner, ErrorMessage, EmptyState } from '@/components/common';
import { formatCurrency, formatDateTime } from '@/utils/format.utils';

/**
 * Interfaz para compra con información de película
 */
interface PurchaseWithMovie extends PurchaseResponse {
  movie?: MovieResponse;
}

/**
 * Página de historial de compras
 */
export const PurchasesPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [purchases, setPurchases] = useState<PurchaseWithMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carga el historial de compras
   */
  useEffect(() => {
    const loadPurchases = async () => {
      if (!user) return;

      try {
        setLoading(true);
        setError(null);

        // Cargar compras del usuario
        const purchasesData = await purchasesApi.getPurchasesByUser(user.id);

        // Cargar información de películas para cada compra
        const purchasesWithMovies = await Promise.all(
          purchasesData.map(async (purchase) => {
            try {
              const movie = await moviesApi.getMovieById(purchase.movieId);
              return { ...purchase, movie };
            } catch (err) {
              console.error(`Error loading movie ${purchase.movieId}:`, err);
              return purchase;
            }
          })
        );

        // Ordenar por fecha más reciente primero
        purchasesWithMovies.sort(
          (a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime()
        );

        setPurchases(purchasesWithMovies);
      } catch (err) {
        console.error('Error loading purchases:', err);
        setError('Error al cargar el historial de compras');
      } finally {
        setLoading(false);
      }
    };

    loadPurchases();
  }, [user]);

  /**
   * Obtiene la severidad del tag según el estado
   */
  const getStatusSeverity = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return 'success';
      case 'PENDING':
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
      case 'CONFIRMED':
        return 'Confirmada';
      case 'PENDING':
        return 'Pendiente';
      case 'CANCELLED':
        return 'Cancelada';
      default:
        return status;
    }
  };

  /**
   * Obtiene el label del método de pago en español
   */
  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'CREDIT_CARD':
        return 'Tarjeta de Crédito';
      case 'DEBIT_CARD':
        return 'Tarjeta de Débito';
      case 'PSE':
        return 'PSE';
      default:
        return method;
    }
  };

  /**
   * Template para cada item de compra
   */
  const purchaseTemplate = (purchase: PurchaseWithMovie) => {
    return (
      <Card style={{ marginBottom: '1.5rem', backgroundColor: 'var(--cinema-dark-light)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '1.5rem', alignItems: 'center' }}>
          {/* Imagen de la película */}
          <div>
            <img
              src={purchase.movie?.imageUrl || 'https://via.placeholder.com/100x150'}
              alt={purchase.movie?.title || 'Película'}
              style={{
                width: '100px',
                height: '150px',
                objectFit: 'cover',
                borderRadius: '4px',
                border: '2px solid var(--cinema-gold)',
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/100x150?text=Sin+Imagen';
              }}
            />
          </div>

          {/* Información de la compra */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <h3 style={{ color: 'var(--cinema-gold)', margin: 0 }}>
                {purchase.movie?.title || 'Película no disponible'}
              </h3>
              <Tag value={getStatusLabel(purchase.status)} severity={getStatusSeverity(purchase.status)} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', marginTop: '1rem' }}>
              <div>
                <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                  <strong>Número de Compra:</strong>
                </p>
                <p style={{ color: '#e5e7eb' }}>#{purchase.id}</p>
              </div>

              <div>
                <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                  <strong>Fecha:</strong>
                </p>
                <p style={{ color: '#e5e7eb' }}>{formatDateTime(purchase.purchaseDate)}</p>
              </div>

              <div>
                <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                  <strong>Entradas:</strong>
                </p>
                <p style={{ color: '#e5e7eb', fontSize: '1.2rem', fontWeight: 'bold' }}>
                  {purchase.totalTickets}
                </p>
              </div>

              <div>
                <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                  <strong>Total:</strong>
                </p>
                <p style={{ color: 'var(--cinema-gold)', fontSize: '1.3rem', fontWeight: 'bold' }}>
                  {formatCurrency(purchase.totalAmount)}
                </p>
              </div>

              <div>
                <p style={{ color: '#9ca3af', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                  <strong>Método de Pago:</strong>
                </p>
                <p style={{ color: '#e5e7eb' }}>
                  {getPaymentMethodLabel(purchase.paymentMethod)}
                </p>
              </div>
            </div>
          </div>

          {/* Acciones */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Button
              label="Ver Entradas"
              icon="pi pi-ticket"
              onClick={() => navigate(`/purchase-confirmation/${purchase.id}`)}
              style={{
                backgroundColor: 'var(--cinema-red)',
                border: 'none',
              }}
            />
            {purchase.movie && (
              <Button
                label="Ver Película"
                icon="pi pi-video"
                onClick={() => navigate(`/movies/${purchase.movieId}`)}
                className="p-button-outlined"
              />
            )}
          </div>
        </div>
      </Card>
    );
  };

  if (loading) return <Spinner fullScreen message="Cargando tus compras..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container" style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>
          <i className="pi pi-shopping-cart" style={{ marginRight: '0.5rem' }} />
          Mis Compras
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
          {purchases.length > 0
            ? `Tienes ${purchases.length} compra${purchases.length !== 1 ? 's' : ''} en tu historial`
            : 'Aún no has realizado ninguna compra'}
        </p>
      </div>

      {/* Resumen rápido */}
      {purchases.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <Card style={{ backgroundColor: 'var(--cinema-dark-light)' }}>
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-shopping-cart" style={{ fontSize: '2rem', color: 'var(--cinema-gold)', marginBottom: '0.5rem' }} />
              <p style={{ color: '#9ca3af', marginBottom: '0.25rem' }}>Total Compras</p>
              <p style={{ color: '#e5e7eb', fontSize: '2rem', fontWeight: 'bold' }}>{purchases.length}</p>
            </div>
          </Card>

          <Card style={{ backgroundColor: 'var(--cinema-dark-light)' }}>
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-ticket" style={{ fontSize: '2rem', color: 'var(--cinema-red)', marginBottom: '0.5rem' }} />
              <p style={{ color: '#9ca3af', marginBottom: '0.25rem' }}>Total Entradas</p>
              <p style={{ color: '#e5e7eb', fontSize: '2rem', fontWeight: 'bold' }}>
                {purchases.reduce((sum, p) => sum + p.totalTickets, 0)}
              </p>
            </div>
          </Card>

          <Card style={{ backgroundColor: 'var(--cinema-dark-light)' }}>
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-dollar" style={{ fontSize: '2rem', color: '#10B981', marginBottom: '0.5rem' }} />
              <p style={{ color: '#9ca3af', marginBottom: '0.25rem' }}>Total Gastado</p>
              <p style={{ color: '#e5e7eb', fontSize: '1.5rem', fontWeight: 'bold' }}>
                {formatCurrency(purchases.reduce((sum, p) => sum + p.totalAmount, 0))}
              </p>
            </div>
          </Card>
        </div>
      )}

      <Divider />

      {/* Lista de compras */}
      {purchases.length === 0 ? (
        <EmptyState
          icon="pi-shopping-cart"
          title="No tienes compras"
          message="Cuando realices una compra, aparecerá aquí"
        >
          <Button
            label="Explorar Películas"
            icon="pi pi-video"
            onClick={() => navigate('/movies')}
            style={{
              backgroundColor: 'var(--cinema-red)',
              border: 'none',
              marginTop: '1rem',
            }}
          />
        </EmptyState>
      ) : (
        <DataView value={purchases} itemTemplate={purchaseTemplate} />
      )}
    </div>
  );
};

export default PurchasesPage;
