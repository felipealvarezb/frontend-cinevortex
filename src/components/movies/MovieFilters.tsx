/* ==========================================
   MOVIE FILTERS COMPONENT - CineVortex
   Componente de filtros de películas
   ========================================== */

import React from 'react';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { MovieStatus } from '@/types';
import type { MovieFilters as IMovieFilters } from '@/types';
import { MOVIE_GENRES, MOVIE_STATUS_OPTIONS } from '@/utils/constants';

interface MovieFiltersProps {
  filters: IMovieFilters;
  onFilterChange: (filters: IMovieFilters) => void;
  onReset: () => void;
}

/**
 * Componente de filtros de películas
 */
export const MovieFilters: React.FC<MovieFiltersProps> = ({ filters, onFilterChange, onReset }) => {
  const genreOptions = MOVIE_GENRES.map((genre) => ({ label: genre, value: genre }));

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        padding: '1.5rem',
        backgroundColor: 'var(--cinema-dark-light)',
        borderRadius: '8px',
        border: '1px solid var(--cinema-red)',
        marginBottom: '2rem',
      }}
    >
      {/* Búsqueda por título */}
      <div>
        <label
          htmlFor="search"
          style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}
        >
          <i className="pi pi-search" style={{ marginRight: '0.5rem' }} />
          Buscar
        </label>
        <InputText
          id="search"
          value={filters.title || ''}
          onChange={(e) => onFilterChange({ ...filters, title: e.target.value })}
          placeholder="Título de la película..."
          style={{ width: '100%' }}
        />
      </div>

      {/* Filtro por estado */}
      <div>
        <label
          htmlFor="status"
          style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}
        >
          <i className="pi pi-filter" style={{ marginRight: '0.5rem' }} />
          Estado
        </label>
        <Dropdown
          id="status"
          value={filters.status || ''}
          options={MOVIE_STATUS_OPTIONS}
          onChange={(e) => onFilterChange({ ...filters, status: e.value as MovieStatus })}
          placeholder="Todos"
          style={{ width: '100%' }}
        />
      </div>

      {/* Filtro por género */}
      <div>
        <label
          htmlFor="genre"
          style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}
        >
          <i className="pi pi-tag" style={{ marginRight: '0.5rem' }} />
          Género
        </label>
        <Dropdown
          id="genre"
          value={filters.genre || ''}
          options={[{ label: 'Todos', value: '' }, ...genreOptions]}
          onChange={(e) => onFilterChange({ ...filters, genre: e.value })}
          placeholder="Todos"
          style={{ width: '100%' }}
        />
      </div>

      {/* Botón de reset */}
      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
        <Button
          label="Limpiar Filtros"
          icon="pi pi-filter-slash"
          onClick={onReset}
          className="p-button-outlined"
          style={{ width: '100%' }}
        />
      </div>
    </div>
  );
};

export default MovieFilters;
