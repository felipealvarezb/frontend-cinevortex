/* ==========================================
   TYPES INDEX - CineVortex
   Exportación centralizada de todos los tipos
   ========================================== */

// User Types
export {
  UserRole,
  UserStatus,
  DocumentType,
  type UserResponse,
  type AuthResponse,
  type LoginRequest,
  type RegisterRequest,
  type JwtPayload,
  type AuthContextType,
} from './user.types';

// Movie Types
export {
  MovieStatus,
  MovieGenre,
  MovieRating,
  type MovieResponse,
  type CreateMovieRequest,
  type UpdateMovieRequest,
  type MovieFilters,
  type MovieFormData,
} from './movie.types';

// Purchase Types
export {
  PaymentMethod,
  PurchaseStatus,
  PaymentStatus,
  TicketStatus,
  type PurchaseResponse,
  type CreatePurchaseRequest,
  type TicketResponse,
  type PurchaseFormData,
  type PurchaseWithMovie,
  type PurchaseSummary,
} from './purchase.types';

// API Types
export {
  HttpStatus,
  type ApiError,
  type PaginatedResponse,
  type PaginationParams,
  type LoadingState,
  type ApiResponse,
  type AxiosInterceptorConfig,
  type RequestOptions,
  type ValidationError,
  type ValidationResponse,
} from './api.types';
