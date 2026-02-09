/* ==========================================
   MOVIE DETAIL PAGE - CineVortex
   Página de detalle de película con opción de compra
   ========================================== */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { Divider } from 'primereact/divider';
import { Dialog } from 'primereact/dialog';
import { moviesApi } from '@/api';
import { useAuth } from '@/hooks';
import type { MovieResponse } from '@/types';
import { Spinner, ErrorMessage } from '@/components/common';
import { formatDate } from '@/utils/format.utils';
import { ROUTES, TICKET_PRICE } from '@/utils/constants';
import { formatCurrency } from '@/utils';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';

/**
 * Página de detalle de película
 */
export const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [movie, setMovie] = useState<MovieResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  /**
   * Carga la película
   */
  useEffect(() => {
    const loadMovie = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await moviesApi.getMovieById(Number(id));
        setMovie(data);
      } catch (err) {
        setError('Error al cargar la película');
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  /**
   * Maneja el click en comprar
   */
  const handleBuyClick = () => {
    if (!isAuthenticated) {
      setShowAuthDialog(true);
      return;
    }
    // Navegar a página de compra (implementaremos en la siguiente fase)
    navigate(`/purchase/${id}`);
  };

  if (loading) return <Spinner fullScreen message="Cargando película..." />;
  if (error || !movie) return <ErrorMessage message={error || 'Película no encontrada'} />;

  return (
    <div className="container" style={{ padding: '2rem' }}>
      {/* Contenido principal */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Imagen de la película */}
        <div>
          <img
            src={movie.imageUrl || 'https://via.placeholder.com/400x600?text=Sin+Imagen'}
            alt={movie.title}
            style={{
              width: '100%',
              borderRadius: '8px',
              border: '2px solid var(--cinema-red)',
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x600?text=Sin+Imagen';
            }}
          />
        </div>

        {/* Información de la película */}
        <div>
          <Card>
            {/* Título y estado */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h1 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>{movie.title}</h1>
                <Tag
                  value={movie.status === 'ACTIVE' ? 'En Cartelera' : movie.status === 'COMING_SOON' ? 'Próximamente' : 'No disponible'}
                  severity={movie.status === 'ACTIVE' ? 'success' : movie.status === 'COMING_SOON' ? 'warning' : 'danger'}
                />
              </div>
              {movie.originalTitle && movie.originalTitle !== movie.title && (
                <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Título original: {movie.originalTitle}</p>
              )}
            </div>

            <Divider />

            {/* Detalles */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              {movie.genre && (
                <div>
                  <strong style={{ color: 'var(--cinema-gold)' }}>
                    <i className="pi pi-tag" style={{ marginRight: '0.5rem' }} />
                    Género:
                  </strong>
                  <p style={{ color: '#e5e7eb' }}>{movie.genre}</p>
                </div>
              )}

              {movie.director && (
                <div>
                  <strong style={{ color: 'var(--cinema-gold)' }}>
                    <i className="pi pi-user" style={{ marginRight: '0.5rem' }} />
                    Director:
                  </strong>
                  <p style={{ color: '#e5e7eb' }}>{movie.director}</p>
                </div>
              )}

              {movie.releaseDate && (
                <div>
                  <strong style={{ color: 'var(--cinema-gold)' }}>
                    <i className="pi pi-calendar" style={{ marginRight: '0.5rem' }} />
                    Estreno:
                  </strong>
                  <p style={{ color: '#e5e7eb' }}>{formatDate(movie.releaseDate)}</p>
                </div>
              )}

              {movie.rating && (
                <div>
                  <strong style={{ color: 'var(--cinema-gold)' }}>
                    <i className="pi pi-star-fill" style={{ marginRight: '0.5rem' }} />
                    Clasificación:
                  </strong>
                  <p style={{ color: '#e5e7eb' }}>{movie.rating}</p>
                </div>
              )}

              {movie.language && (
                <div>
                  <strong style={{ color: 'var(--cinema-gold)' }}>
                    <i className="pi pi-globe" style={{ marginRight: '0.5rem' }} />
                    Idioma:
                  </strong>
                  <p style={{ color: '#e5e7eb' }}>{movie.language}</p>
                </div>
              )}
            </div>

            <Divider />

            {/* Descripción */}
            {movie.description && (
              <>
                <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '1rem' }}>Sinopsis</h3>
                <p style={{ color: '#e5e7eb', lineHeight: 1.6, marginBottom: '1.5rem' }}>{movie.description}</p>
                <Divider />
              </>
            )}

            {/* Precio y compra */}
            <div style={{ backgroundColor: 'var(--cinema-dark-light)', padding: '1.5rem', borderRadius: '8px', marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: 'var(--cinema-gold)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Precio por entrada:
                  </p>
                  <p style={{ color: '#fff', fontSize: '2rem', fontWeight: 'bold' }}>
                    {formatCurrency(TICKET_PRICE)}
                  </p>
                </div>
                <Button
                  label={isAuthenticated ? 'Comprar Entradas' : 'Iniciar Sesión para Comprar'}
                  icon="pi pi-shopping-cart"
                  onClick={handleBuyClick}
                  disabled={movie.status !== 'ACTIVE'}
                  style={{
                    backgroundColor: movie.status === 'ACTIVE' ? 'var(--cinema-red)' : '#6b7280',
                    border: 'none',
                    padding: '1rem 2rem',
                    fontSize: '1.1rem',
                  }}
                />
              </div>
            </div>

            {/* Botón volver */}
            <div style={{ marginTop: '1.5rem' }}>
              <Button
                label="Volver al catálogo"
                icon="pi pi-arrow-left"
                onClick={() => navigate(ROUTES.MOVIES)}
                className="p-button-outlined"
              />
            </div>
          </Card>
        </div>
      </div>

      {/* Dialog de autenticación */}
      <Dialog
        visible={showAuthDialog}
        onHide={() => setShowAuthDialog(false)}
        style={{ width: '500px' }}
        modal
        dismissableMask
      >
        {authMode === 'login' ? (
          <div>
            <LoginPage />
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Button
                label="¿No tienes cuenta? Regístrate"
                className="p-button-text"
                onClick={() => setAuthMode('register')}
              />
            </div>
          </div>
        ) : (
          <div>
            <RegisterPage />
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Button
                label="¿Ya tienes cuenta? Inicia sesión"
                className="p-button-text"
                onClick={() => setAuthMode('login')}
              />
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default MovieDetailPage;
