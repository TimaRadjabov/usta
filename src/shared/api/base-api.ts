import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { useAuthStore } from '@/features/auth/model/auth-store';
import { API_BASE_URL } from '@shared/constants';

/**
 * Типы для API ответов
 */
export interface ApiResponse<T = unknown> {
  data: T;
  statusCode: number;
}

export interface ApiError {
  message: string;
  statusCode: number;
  data?: unknown;
}

/**
 * Базовый инстанс Axios для всех запросов
 * Использует константу API_BASE_URL из shared/constants
 */
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 секунд
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor: Добавляет Access Token в заголовки
 */
api.interceptors.request.use(
  (config) => {
    // Берем токен напрямую из Zustand стора
    const token = useAuthStore.getState().accessToken;
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor: Обработка ошибок (401 Unauthorized, сетевые ошибки)
 */
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Если получили 401 и это не повторный запрос
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Здесь должна быть логика Refresh Token
        // Если обновление токена не удалось — выходим из системы
        const isRefreshPath = originalRequest.url?.includes('/auth/refresh');
        
        if (isRefreshPath) {
          useAuthStore.getState().logout();
          return Promise.reject(error);
        }

        // В MVP v1.0, если токен просрочен, проще всего разлогинить пользователя
        // Для v2.0 здесь добавится вызов authService.refreshTokens()
        useAuthStore.getState().logout();
        
      } catch (refreshError) {
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }

    // Обработка сетевых ошибок и таймаутов
    if (!error.response) {
      console.error('Network error:', error.message);
      // Можно добавить уведомление пользователю о проблемах с сетью
    }

    return Promise.reject(error);
  }
);

/**
 * Вспомогательная функция для безопасной обработки ошибок API
 */
export function handleApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    return {
      message: error.response?.data?.message || error.message || 'Unknown error',
      statusCode: error.response?.status || 0,
      data: error.response?.data,
    };
  }
  
  return {
    message: error instanceof Error ? error.message : 'Unknown error',
    statusCode: 0,
  };
}