/* ==========================================
   FORMAT UTILS - CineVortex
   Utilidades para formateo de datos
   ========================================== */

import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Formatea un número como precio en pesos colombianos
 * @param amount - Cantidad a formatear
 * @returns String con formato de moneda
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formatea un número con separadores de miles
 * @param num - Número a formatear
 * @returns String con formato de número
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-CO').format(num);
};

/**
 * Formatea una fecha ISO a formato legible
 * @param isoDate - Fecha en formato ISO
 * @param formatStr - Formato deseado (por defecto: dd/MM/yyyy)
 * @returns Fecha formateada
 */
export const formatDate = (isoDate: string, formatStr: string = 'dd/MM/yyyy'): string => {
  try {
    const date = parseISO(isoDate);
    return format(date, formatStr, { locale: es });
  } catch (error) {
    console.error('Error formateando fecha:', error);
    return isoDate;
  }
};

/**
 * Formatea una fecha ISO con hora
 * @param isoDate - Fecha en formato ISO
 * @returns Fecha y hora formateada
 */
export const formatDateTime = (isoDate: string): string => {
  return formatDate(isoDate, "dd/MM/yyyy 'a las' HH:mm");
};

/**
 * Formatea una fecha para mostrar solo la hora
 * @param isoDate - Fecha en formato ISO
 * @returns Hora formateada
 */
export const formatTime = (isoDate: string): string => {
  return formatDate(isoDate, 'HH:mm');
};

/**
 * Formatea una fecha para el input date de HTML
 * @param isoDate - Fecha en formato ISO o Date
 * @returns Fecha en formato yyyy-MM-dd
 */
export const formatDateForInput = (isoDate: string | Date): string => {
  try {
    const date = typeof isoDate === 'string' ? parseISO(isoDate) : isoDate;
    return format(date, 'yyyy-MM-dd');
  } catch (error) {
    console.error('Error formateando fecha para input:', error);
    return '';
  }
};

/**
 * Formatea una fecha relativa (hace X tiempo)
 * @param isoDate - Fecha en formato ISO
 * @returns String con tiempo relativo
 */
export const formatRelativeTime = (isoDate: string): string => {
  try {
    const date = parseISO(isoDate);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'hace un momento';
    if (diffInSeconds < 3600) return `hace ${Math.floor(diffInSeconds / 60)} minutos`;
    if (diffInSeconds < 86400) return `hace ${Math.floor(diffInSeconds / 3600)} horas`;
    if (diffInSeconds < 604800) return `hace ${Math.floor(diffInSeconds / 86400)} días`;
    return formatDate(isoDate);
  } catch (error) {
    console.error('Error calculando tiempo relativo:', error);
    return isoDate;
  }
};

/**
 * Capitaliza la primera letra de un string
 * @param str - String a capitalizar
 * @returns String capitalizado
 */
export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Trunca un texto a una longitud específica
 * @param text - Texto a truncar
 * @param maxLength - Longitud máxima
 * @param suffix - Sufijo a agregar (por defecto: '...')
 * @returns Texto truncado
 */
export const truncateText = (text: string, maxLength: number, suffix: string = '...'): string => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength - suffix.length) + suffix;
};

/**
 * Formatea un nombre completo (firstName + lastName)
 * @param firstName - Nombre
 * @param lastName - Apellido
 * @returns Nombre completo formateado
 */
export const formatFullName = (firstName: string, lastName: string): string => {
  return `${capitalize(firstName)} ${capitalize(lastName)}`;
};

/**
 * Formatea un número de teléfono colombiano
 * @param phone - Número de teléfono
 * @returns Teléfono formateado
 */
export const formatPhoneNumber = (phone: string): string => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
};

/**
 * Formatea los últimos 4 dígitos de una tarjeta
 * @param lastFour - Últimos 4 dígitos
 * @returns String formateado (ej: **** 1234)
 */
export const formatCardNumber = (lastFour: string): string => {
  return `**** **** **** ${lastFour}`;
};

/**
 * Formatea el estado de una película
 * @param status - Estado de la película
 * @returns Estado formateado en español
 */
export const formatMovieStatus = (status: string): string => {
  const statusMap: Record<string, string> = {
    ACTIVE: 'En Cartelera',
    INACTIVE: 'Inactiva',
    COMING_SOON: 'Próximamente',
  };
  return statusMap[status] || status;
};

/**
 * Formatea el estado de una compra
 * @param status - Estado de la compra
 * @returns Estado formateado en español
 */
export const formatPurchaseStatus = (status: string): string => {
  const statusMap: Record<string, string> = {
    PENDING: 'Pendiente',
    CONFIRMED: 'Confirmada',
    CANCELLED: 'Cancelada',
  };
  return statusMap[status] || status;
};

/**
 * Formatea el estado de un ticket
 * @param status - Estado del ticket
 * @returns Estado formateado en español
 */
export const formatTicketStatus = (status: string): string => {
  const statusMap: Record<string, string> = {
    VALID: 'Válido',
    USED: 'Usado',
    CANCELLED: 'Cancelado',
  };
  return statusMap[status] || status;
};

/**
 * Formatea el método de pago
 * @param method - Método de pago
 * @returns Método formateado en español
 */
export const formatPaymentMethod = (method: string): string => {
  const methodMap: Record<string, string> = {
    CREDIT_CARD: 'Tarjeta de Crédito',
    DEBIT_CARD: 'Tarjeta de Débito',
    PSE: 'PSE',
  };
  return methodMap[method] || method;
};
