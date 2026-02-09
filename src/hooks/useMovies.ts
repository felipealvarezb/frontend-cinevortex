/* ==========================================
   USE MOVIES HOOK - CineVortex
   Hook para gestión de películas
   ========================================== */

import { useState, useEffect, useCallback } from 'react';
import type { MovieResponse, MovieFilters } from '@/types';
import { moviesApi } from '@/api';

interface UseMoviesResult {
  movies: MovieResponse[];
  loading: boolean;
  error: string | null;
  refetch: (filters?: MovieFilters) => Promise<void>;
  getMovie: (id: number) => Promise<MovieResponse | null>;
}

/**
 * Hook personalizado para gestionar películas
 * @param initialFilters - Filtros iniciales opcionales
 * @returns Estado y funciones para gestionar películas
 */
export const useMovies = (initialFilters?: MovieFilters): UseMoviesResult => {
  const [movies, setMovies] = useState<MovieResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Obtiene las películas del backend
   */
  const fetchMovies = useCallback(async (filters?: MovieFilters) => {
    try {
      setLoading(true);
      setError(null);
      const data = await moviesApi.getMovies(filters);
      setMovies(data);
    } catch (err) {
      console.error('Error obteniendo películas:', err);
      setError('Error al cargar las películas');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Obtiene una película específica por ID
   */
  const getMovie = useCallback(async (id: number): Promise<MovieResponse | null> => {
    try {
      const movie = await moviesApi.getMovieById(id);
      return movie;
    } catch (err) {
      console.error('Error obteniendo película:', err);
      return null;
    }
  }, []);

  /**
   * Refresca las películas
   */
  const refetch = useCallback(
    async (filters?: MovieFilters) => {
      await fetchMovies(filters);
    },
    [fetchMovies]
  );

  /**
   * Carga inicial de películas
   */
  useEffect(() => {
    fetchMovies(initialFilters);
  }, [fetchMovies, initialFilters]);

  return {
    movies,
    loading,
    error,
    refetch,
    getMovie,
  };
};

export default useMovies;
