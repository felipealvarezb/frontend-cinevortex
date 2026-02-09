/* ==========================================
   MOVIES PAGE - CineVortex
   Página de catálogo de películas
   ========================================== */

import React, { useState } from 'react';
import { useMovies } from '@/hooks';
import { MovieCard, MovieFilters } from '@/components/movies';
import { Spinner, ErrorMessage, EmptyState } from '@/components/common';
import type { MovieFilters as IMovieFilters } from '@/types';

/**
 * Página de catálogo de películas
 */
export const MoviesPage: React.FC = () => {
  const [filters, setFilters] = useState<IMovieFilters>({});
  const { movies, loading, error, refetch } = useMovies(filters);

  /**
   * Maneja cambios en los filtros
   */
  const handleFilterChange = (newFilters: IMovieFilters) => {
    setFilters(newFilters);
    refetch(newFilters);
  };

  /**
   * Resetea los filtros
   */
  const handleResetFilters = () => {
    setFilters({});
    refetch({});
  };

  return (
    <div className="container" style={{ padding: '2rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--cinema-gold)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          <i className="pi pi-video" style={{ marginRight: '0.5rem' }} />
          Cartelera de Películas
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
          Explora nuestro catálogo y encuentra tu próxima película favorita
        </p>
      </div>

      {/* Filtros */}
      <MovieFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {/* Contenido */}
      {loading && <Spinner message="Cargando películas..." />}

      {error && <ErrorMessage message={error} onRetry={() => refetch(filters)} />}

      {!loading && !error && movies.length === 0 && (
        <EmptyState
          icon="pi pi-inbox"
          title="No se encontraron películas"
          message="No hay películas que coincidan con los filtros seleccionados"
          action={{
            label: 'Limpiar filtros',
            onClick: handleResetFilters,
          }}
        />
      )}

      {!loading && !error && movies.length > 0 && (
        <>
          {/* Contador de resultados */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'var(--cinema-gold)', fontSize: '1.1rem' }}>
              <i className="pi pi-list" style={{ marginRight: '0.5rem' }} />
              {movies.length} {movies.length === 1 ? 'película encontrada' : 'películas encontradas'}
            </p>
          </div>

          {/* Grid de películas */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '2rem',
            }}
          >
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MoviesPage;
