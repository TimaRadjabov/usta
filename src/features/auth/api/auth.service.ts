import { api } from "@shared/api";
import { User } from "@/entities/user/model/types";

// Интерфейс ответа при успешной авторизации
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export const authService = {
  /**
   * 1. Отправка SMS-OTP кода
   * Эндпоинт: POST /auth/send-otp
   */
  async sendOtp(phone: string): Promise<{ success: boolean }> {
    const { data } = await api.post("/auth/send-otp", { phone });
    return data;
  },

  /**
   * 2. Подтверждение номера и получение токенов
   * Эндпоинт: POST /auth/verify-otp
   */
  async verifyOtp(phone: string, code: string): Promise<AuthResponse & { token?: string } > {
    const { data } = await api.post<any>("/auth/verify-otp", { phone, code });

    // Backend может возвращать { token, user } или { accessToken, refreshToken, user }
    const accessToken = data.accessToken ?? data.token ?? null;
    const refreshToken = data.refreshToken ?? null;

    if (accessToken) {
      localStorage.setItem("accessToken", accessToken);
    }
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    }

    return { accessToken, refreshToken, user: data.user, token: data.token };
  },

  /**
   * 3. Получение данных текущего пользователя
   * Эндпоинт: GET /auth/me
   */
  async getMe(): Promise<User> {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },

  /**
   * 4. Обновление пары токенов (Refresh logic)
   */
  async refreshTokens(): Promise<string> {
    const refreshToken = localStorage.getItem("refreshToken");
    const { data } = await api.post("/auth/refresh", { refreshToken });
    
    if (data.accessToken) {
      localStorage.setItem("accessToken", data.accessToken);
    }
    
    return data.accessToken;
  },

  /**
   * 5. Выход из системы
   * Примечание: Используйте router из компонента для навигации с учетом локали
   */
  logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    // Редирект будет обработан через Zustand store или компонентом
    // window.location.href не используется, так как не учитывает локаль
  }
};