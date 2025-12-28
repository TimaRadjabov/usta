/**
 * Роли пользователей в системе
 */
export type UserRole = 'client' | 'master';

/**
 * Статусы верификации мастера (Неделя 2-3)
 */
export type VerificationStatus = 'none' | 'pending' | 'verified' | 'rejected';

/**
 * Базовый интерфейс пользователя
 */
export interface User {
  id: string;
  phone: string;              // Формат: 998XXXXXXXXX
  role: UserRole | null;      // null до момента выбора в role-selector
  name?: string;
  avatarUrl?: string;
  city: 'Fergana';            // Фиксированный город
  createdAt: string;
}

/**
 * Расширенная информация для профиля Клиента
 */
export interface ClientInfo extends User {
  role: 'client';
  // Здесь можно добавить специфичные поля: общее кол-во заказов и т.д.
  activeOrdersCount: number;
}

/**
 * Расширенная информация для профиля Мастера (подготовка к Неделе 2-3)
 */
export interface MasterInfo extends User {
  role: 'master';
  specialization: string[];   // Категории услуг (сантехника, электрика)
  experience?: number;        // Лет опыта
  bio?: string;
  rating: number;             // Средний рейтинг
  reviewsCount: number;
  isVerified: boolean;
  verificationStatus: VerificationStatus;
}

/**
 * Тип данных при обновлении профиля
 */
export interface UpdateUserDto {
  name?: string;
  avatarUrl?: string;
  role?: UserRole;
}