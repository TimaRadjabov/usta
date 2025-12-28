'use client';

import { useAuthStore } from '@/features/auth/model/auth-store';
import { SidebarNav } from './SidebarNav';
import { ProfileBlock } from './ProfileBlock';
import { LoginButton } from './LoginButton';

interface SidebarContentProps {
  isOpen: boolean;
}

export const SidebarContent = ({ isOpen }: SidebarContentProps) => {
  const { isAuth } = useAuthStore();

  return (
    <>
      {/* Навигация (только для авторизованных) */}
      {isAuth && (
        <nav className="flex-1">
          <SidebarNav isOpen={isOpen} />
        </nav>
      )}

      {/* Профиль в нижней части (если авторизован) или кнопка входа */}
      {isAuth ? (
        <ProfileBlock isOpen={isOpen} />
      ) : (
        <LoginButton isOpen={isOpen} />
      )}
    </>
  );
};
