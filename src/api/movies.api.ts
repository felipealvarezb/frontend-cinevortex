/* ==========================================
   MOVIES API - CineVortex
   Servicios de gestión de películas
   ========================================== */

import { apiCore } from './axios.config';
import type {
  MovieResponse,
  CreateMovieRequest,
  UpdateMovieRequest,
  MovieFilters,
} from '@/types';

/**
 * Obtiene todas las películas con filtros opcionales
 * @param filters - Filtros de búsqueda (status, title, genre)
 * @returns Lista de películas
 */
export const getMovies = async (filters?: MovieFilters): Promise<MovieResponse[]> => {
  const params: Record<string, string> = {};
  
  if (filters?.status) params.status = filters.status;
  if (filters?.title) params.title = filters.title;
  if (filters?.genre) params.genre = filters.genre;

  const response = await apiCore.get<MovieResponse[]>('/movies', { params });
  return response.data;
};

/**
 * Obtiene una película por ID
 * @param id - ID de la película
 * @returns Película encontrada
 */
export const getMovieById = async (id: number): Promise<MovieResponse> => {
  const response = await apiCore.get<MovieResponse>(`/movies/${id}`);
  return response.data;
};

/**
 * Crea una nueva película (solo ADMIN)
 * @param movieData - Datos de la película a crear
 * @returns Película creada
 */
export const createMovie = async (movieData: CreateMovieRequest): Promise<MovieResponse> => {
  const formData = new FormData();
  
  // Crear objeto JSON con los datos de la película (sin la imagen)
  const movieJson = {
    title: movieData.title,
    ...(movieData.originalTitle && { originalTitle: movieData.originalTitle }),
    ...(movieData.description && { description: movieData.description }),
    ...(movieData.genre && { genre: movieData.genre }),
    ...(movieData.releaseDate && { releaseDate: movieData.releaseDate }),
    ...(movieData.director && { director: movieData.director }),
    ...(movieData.rating && { rating: movieData.rating }),
    ...(movieData.language && { language: movieData.language }),
    ...(movieData.status && { status: movieData.status }),
  };
  
  // Crear un Blob con el JSON especificando el Content-Type correcto
  const movieBlob = new Blob([JSON.stringify(movieJson)], { type: 'application/json' });
  formData.append('movie', movieBlob);
  
  // Agregar archivo de imagen si existe
  if (movieData.image) {
    formData.append('image', movieData.image);
  }

  const response = await apiCore.post<MovieResponse>('/movies', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Actualiza una película existente (solo ADMIN)
 * @param id - ID de la película a actualizar
 * @param movieData - Datos actualizados
 * @returns Película actualizada
 */
export const updateMovie = async (
  id: number,
  movieData: UpdateMovieRequest
): Promise<MovieResponse> => {
  const formData = new FormData();
  
  // Crear objeto JSON con los datos de la película (sin la imagen)
  const movieJson: Record<string, any> = {};
  
  if (movieData.title !== undefined) movieJson.title = movieData.title;
  if (movieData.originalTitle !== undefined) movieJson.originalTitle = movieData.originalTitle;
  if (movieData.description !== undefined) movieJson.description = movieData.description;
  if (movieData.genre !== undefined) movieJson.genre = movieData.genre;
  if (movieData.releaseDate !== undefined) movieJson.releaseDate = movieData.releaseDate;
  if (movieData.director !== undefined) movieJson.director = movieData.director;
  if (movieData.rating !== undefined) movieJson.rating = movieData.rating;
  if (movieData.language !== undefined) movieJson.language = movieData.language;
  if (movieData.status !== undefined) movieJson.status = movieData.status;
  
  // Crear un Blob con el JSON especificando el Content-Type correcto
  const movieBlob = new Blob([JSON.stringify(movieJson)], { type: 'application/json' });
  formData.append('movie', movieBlob);
  
  // Agregar archivo de imagen si existe
  if (movieData.image) {
    formData.append('image', movieData.image);
  }

  const response = await apiCore.put<MovieResponse>(`/movies/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Desactiva una película (solo ADMIN)
 * @param id - ID de la película a desactivar
 */
export const deleteMovie = async (id: number): Promise<void> => {
  await apiCore.delete(`/movies/${id}`);
};

/**
 * Obtiene películas activas (en cartelera)
 * @returns Lista de películas activas
 */
export const getActiveMovies = async (): Promise<MovieResponse[]> => {
  return getMovies({ status: 'ACTIVE' });
};

/**
 * Busca películas por título
 * @param title - Título a buscar
 * @returns Lista de películas que coinciden
 */
export const searchMoviesByTitle = async (title: string): Promise<MovieResponse[]> => {
  return getMovies({ title });
};

/**
 * Obtiene películas por género
 * @param genre - Género a buscar
 * @returns Lista de películas del género
 */
export const getMoviesByGenre = async (genre: string): Promise<MovieResponse[]> => {
  return getMovies({ genre });
};

export default {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
  getActiveMovies,
  searchMoviesByTitle,
  getMoviesByGenre,
};
