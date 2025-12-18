/**
 * Общие типы для приложения
 * Используются в entities, features, widgets
 */

export type UserRole = 'client' | 'master' | 'admin' | 'guest';

export interface UserBase {
  id: string;
  phone: string;
  name: string;
  avatar?: string;
  role: UserRole;
  verified: boolean;
  createdAt: Date;
}

export interface MasterInfo extends UserBase {
  role: 'master';
  about?: string;
  experience?: number; // в годах
  ratingsAvg?: number;
  completedOrdersCount: number;
  verificationStatus: 'pending' | 'verified' | 'rejected';
}

export interface ClientInfo extends UserBase {
  role: 'client';
}

export type Order = {
  id: string;
  clientId: string;
  masterId?: string;
  status: OrderStatus;
  description: string;
  price?: number;
  paymentStatus: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type OrderStatus =
  | 'searching'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded';

export interface Review {
  id: string;
  orderId: string;
  clientId: string;
  masterId: string;
  rating: number; // 1-5
  text: string;
  createdAt: Date;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
}
