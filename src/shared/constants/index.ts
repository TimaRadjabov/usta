/**
 * Константы приложения
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const APP_NAME = 'Usta.uz';

export const ROUTES = {
  HOME: '/',
  SEARCH: '/search',
  MASTER: (id: string) => `/master/${id}`,
  MY_ORDERS: '/my/orders',
  MY_PROFILE: '/my/profile',
  ADMIN: '/admin',
} as const;

export const USER_ROLES = {
  GUEST: 'guest',
  CLIENT: 'client',
  MASTER: 'master',
  ADMIN: 'admin',
} as const;

export const ORDER_STATUSES = {
  SEARCHING: 'searching',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const PAYMENT_STATUSES = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const;

export const RATINGS_SCALE = [1, 2, 3, 4, 5] as const;

export const SERVICE_CATEGORIES = [
  { id: '1', name: 'Сантехника', icon: '🔧' },
  { id: '2', name: 'Электрика', icon: '⚡' },
  { id: '3', name: 'Строительство', icon: '🏗️' },
  { id: '4', name: 'Отделка', icon: '🎨' },
  { id: '5', name: 'Уборка', icon: '🧹' },
  { id: '6', name: 'Ремонт окон', icon: '🪟' },
] as const;

/**
 * Префиксирует путь текущей локалью. Если `path` === '/' возвращает '/{locale}'
 * Важно: не добавляет завершающий слеш для корня.
 */
export function withLocale(path: string, locale?: string) {
  if (!locale) return path;
  const normalized = path === '/' ? '' : path;
  return `/${locale}${normalized}`;
}
