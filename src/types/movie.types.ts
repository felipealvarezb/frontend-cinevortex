/* ==========================================
   MOVIE TYPES - CineVortex
   Tipos relacionados con películas
   ========================================== */

/**
 * Estados de película
 */
export enum MovieStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  COMING_SOON = 'COMING_SOON',
}

/**
 * Géneros de películas
 */
export enum MovieGenre {
  ACTION = 'Action',
  COMEDY = 'Comedy',
  DRAMA = 'Drama',
  SCI_FI = 'Sci-Fi',
  HORROR = 'Horror',
  ROMANCE = 'Romance',
  THRILLER = 'Thriller',
  ADVENTURE = 'Adventure',
  FANTASY = 'Fantasy',
  ANIMATION = 'Animation',
  DOCUMENTARY = 'Documentary',
  CRIME = 'Crime',
  MYSTERY = 'Mystery',
  WAR = 'War',
  MUSICAL = 'Musical',
}

/**
 * Clasificaciones de edad (Rating)
 */
export enum MovieRating {
  G = 'G',             // General Audiences
  PG = 'PG',           // Parental Guidance
  PG_13 = 'PG-13',     // Parents Strongly Cautioned
  R = 'R',             // Restricted
  NC_17 = 'NC-17',     // Adults Only
  NR = 'NR',           // Not Rated
}

/**
 * Respuesta del backend al obtener información de película
 */
export interface MovieResponse {
  id: number;
  title: string;
  originalTitle: string;
  description: string;
  genre: string;
  releaseDate: string; // YYYY-MM-DD
  director: string;
  rating: string;
  language: string;
  imageUrl: string;
  status: MovieStatus;
  createdAt: string; // ISO DateTime
}

/**
 * Request para crear película (ahora con archivo de imagen)
 */
export interface CreateMovieRequest {
  title: string;
  originalTitle?: string;
  description?: string;
  genre?: string;
  releaseDate?: string; // YYYY-MM-DD
  director?: string;
  rating?: string;
  language?: string;
  image?: File; // Archivo de imagen en lugar de URL
  status?: MovieStatus;
}

/**
 * Request para actualizar película (ahora con archivo de imagen)
 */
export interface UpdateMovieRequest {
  title?: string;
  originalTitle?: string;
  description?: string;
  genre?: string;
  releaseDate?: string; // YYYY-MM-DD
  director?: string;
  rating?: string;
  language?: string;
  image?: File; // Archivo de imagen en lugar de URL
  status?: MovieStatus;
}

/**
 * Filtros para búsqueda de películas
 */
export interface MovieFilters {
  status?: MovieStatus;
  title?: string;
  genre?: string;
}

/**
 * Datos de película para formulario (con archivo de imagen)
 */
export interface MovieFormData {
  title: string;
  originalTitle: string;
  description: string;
  genre: string;
  releaseDate: string;
  director: string;
  rating: string;
  language: string;
  image?: FileList; // FileList para el input file
  status: MovieStatus;
}
