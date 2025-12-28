import { api } from "@shared/api";
import { User, UpdateUserDto } from "../model/types";

export const userApi = {
  /**
   * Получение данных текущего авторизованного пользователя
   * Используется при инициализации приложения или обновлении сессии
   * Эндпоинт: GET /auth/me
   */
  async getMe(): Promise<User> {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },

  /**
   * Обновление профиля пользователя (имя, аватар, роль)
   * Используется в RoleSelector и на странице настроек профиля
   * Эндпоинт: PATCH /users/:id
   */
  async updateProfile(userId: string, dto: UpdateUserDto): Promise<User> {
    const { data } = await api.patch<User>(`/users/${userId}`, dto);
    return data;
  },

  /**
   * Загрузка аватара пользователя (подготовка к Неделе 2)
   * Отправляет файл в формате Multipart/form-data
   */
  async uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await api.post<{ avatarUrl: string }>(
      "/users/avatar/upload", 
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data;
  }
};