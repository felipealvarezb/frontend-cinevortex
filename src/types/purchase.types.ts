/* ==========================================
   PURCHASE TYPES - CineVortex
   Tipos relacionados con compras y tickets
   ========================================== */

/**
 * Métodos de pago
 */
export enum PaymentMethod {
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  PSE = 'PSE',
}

/**
 * Estados de compra
 */
export enum PurchaseStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
}

/**
 * Estados de pago
 */
export enum PaymentStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

/**
 * Estados de ticket
 */
export enum TicketStatus {
  VALID = 'VALID',
  USED = 'USED',
  CANCELLED = 'CANCELLED',
}

/**
 * Respuesta del backend al obtener información de compra
 */
export interface PurchaseResponse {
  id: number;
  userId: number;
  movieId: number;
  purchaseDate: string; // ISO DateTime
  totalTickets: number;
  unitPrice: number; // decimal
  totalAmount: number; // decimal
  status: PurchaseStatus;
  createdAt: string; // ISO DateTime
}

/**
 * Request para crear una compra
 */
export interface CreatePurchaseRequest {
  movieId: number;
  totalTickets: number;
  paymentMethod: PaymentMethod;
  cardHolderName: string;
  cardLastFourDigits: string;
  cardType?: string;
}

/**
 * Respuesta del backend al obtener información de ticket
 */
export interface TicketResponse {
  id: number;
  purchaseId: number;
  ticketNumber: string;
  seatNumber: string;
  status: TicketStatus;
  qrCode: string;
  createdAt: string; // ISO DateTime
  updatedAt: string; // ISO DateTime
}

/**
 * Datos de formulario de compra
 */
export interface PurchaseFormData {
  movieId: number;
  totalTickets: number;
  paymentMethod: PaymentMethod;
  cardHolderName: string;
  cardLastFourDigits: string;
  cardType: string;
}

/**
 * Compra extendida con información de película
 */
export interface PurchaseWithMovie extends PurchaseResponse {
  movieTitle?: string;
  movieImageUrl?: string;
}

/**
 * Resumen de compra para confirmación
 */
export interface PurchaseSummary {
  movieTitle: string;
  movieImageUrl: string;
  totalTickets: number;
  unitPrice: number;
  totalAmount: number;
  purchaseDate: string;
  purchaseId: number;
}
