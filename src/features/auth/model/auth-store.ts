import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, UserRole } from '@/entities/user/model/types';

interface AuthState {
  // Данные пользователя
  user: User | null;
  isAuth: boolean;
  accessToken: string | null;
  
  // Действия (Actions)
  setAuth: (user: User, token: string) => void;
  updateUser: (userData: Partial<User>) => void;
  setRole: (role: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuth: false,
      accessToken: null,

      // Вызывается после успешного verify-otp
      setAuth: (user, token) => set({ 
        user, 
        accessToken: token, 
        isAuth: true 
      }),

      // Вызывается при обновлении профиля или смене аватара
      updateUser: (userData) => set((state) => ({
        user: state.user ? { ...state.user, ...userData } : null
      })),

      // Специальный экшен для шага выбора роли
      setRole: (role) => set((state) => ({
        user: state.user ? { ...state.user, role } : null
      })),

      // Очистка состояния при выходе
      logout: () => {
        localStorage.removeItem('refreshToken'); // Удаляем refresh токен
        set({ user: null, isAuth: false, accessToken: null });
      },
    }),
    {
      name: 'usta-auth-storage', // Ключ в localStorage
      storage: createJSONStorage(() => localStorage),
      // Сохраняем только пользователя и accessToken, 
      // refreshToken лучше держать отдельно в HttpOnly Cookie или просто в localStorage
      partialize: (state) => ({ 
        user: state.user, 
        isAuth: state.isAuth, 
        accessToken: state.accessToken 
      }),
    }
  )
);