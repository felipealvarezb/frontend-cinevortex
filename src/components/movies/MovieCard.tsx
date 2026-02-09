/* ==========================================
   MOVIE CARD COMPONENT - CineVortex
   Tarjeta de película
   ========================================== */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import type { MovieResponse } from '@/types';
import { formatDate } from '@/utils/format.utils';
import { ROUTES } from '@/utils/constants';

interface MovieCardProps {
  movie: MovieResponse;
}

/**
 * Componente de tarjeta de película
 */
export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const navigate = useNavigate();

  /**
   * Obtiene la severidad del tag según el estado
   */
  const getStatusSeverity = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'success';
      case 'COMING_SOON':
        return 'warning';
      case 'INACTIVE':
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
      case 'ACTIVE':
        return 'En Cartelera';
      case 'COMING_SOON':
        return 'Próximamente';
      case 'INACTIVE':
        return 'No disponible';
      default:
        return status;
    }
  };

  const header = (
    <div style={{ position: 'relative' }}>
      <img
        alt={movie.title}
        src={movie.imageUrl || 'https://via.placeholder.com/300x450?text=Sin+Imagen'}
        style={{
          width: '100%',
          height: '400px',
          objectFit: 'cover',
        }}
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450?text=Sin+Imagen';
        }}
      />
      <Tag
        value={getStatusLabel(movie.status)}
        severity={getStatusSeverity(movie.status)}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
        }}
      />
    </div>
  );

  return (
    <Card
      header={header}
      style={{
        backgroundColor: 'var(--cinema-dark-light)',
        border: '1px solid var(--cinema-red)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem', fontSize: '1.2rem' }}>
          {movie.title}
        </h3>

        {movie.genre && (
          <p style={{ color: '#9ca3af', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            <i className="pi pi-tag" style={{ marginRight: '0.5rem' }} />
            {movie.genre}
          </p>
        )}

        {movie.director && (
          <p style={{ color: '#9ca3af', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            <i className="pi pi-user" style={{ marginRight: '0.5rem' }} />
            {movie.director}
          </p>
        )}

        {movie.releaseDate && (
          <p style={{ color: '#9ca3af', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            <i className="pi pi-calendar" style={{ marginRight: '0.5rem' }} />
            {formatDate(movie.releaseDate)}
          </p>
        )}

        {movie.rating && (
          <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>
            <i className="pi pi-star-fill" style={{ marginRight: '0.5rem' }} />
            {movie.rating}
          </p>
        )}

        <Button
          label="Ver Detalles"
          icon="pi pi-eye"
          onClick={() => navigate(ROUTES.MOVIE_DETAIL.replace(':id', movie.id.toString()))}
          style={{
            marginTop: 'auto',
            backgroundColor: 'var(--cinema-red)',
            border: 'none',
          }}
        />
      </div>
    </Card>
  );
};

export default MovieCard;
