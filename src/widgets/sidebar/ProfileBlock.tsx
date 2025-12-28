/**
 * Блок профиля в нижней части sidebar
 */

'use client';

import Link from 'next/link';
import { ROUTES } from '@shared/constants';
import { useAuthStore } from '@/features/auth/model/auth-store';

interface ProfileBlockProps {
  isOpen: boolean;
}

export const ProfileBlock = ({ isOpen }: ProfileBlockProps) => {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    // Clear tokens and persisted storage
    try {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('usta-auth-storage');
    } catch (e) {
      /* ignore */
    }

    // Update Zustand
    logout();

    // Notify other parts if needed
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('authLoggedOut'));
    }
  };

  const userName = user?.name ?? 'Профиль';
  const userAvatar = (user as any)?.avatar ?? null;

  return (
    <div className="border-t border-gray-200 p-4">
      <Link
        href={ROUTES.MY_PROFILE}
        className={`flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition group ${
          !isOpen && 'justify-center'
        }`}
      >
        {userAvatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={userAvatar}
            alt={userName}
            className="w-8 h-8 rounded-full object-cover"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-sm font-bold group-hover:shadow-md transition">
            👤
          </div>
        )}
        {isOpen && <span className="font-medium text-gray-800">{userName}</span>}
        {!isOpen && (
          <div className="absolute left-20 bg-gray-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap">
            {userName}
          </div>
        )}
      </Link>

      {/* Logout button shown when user is present */}
      {user && (
        <div className="mt-3">
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 text-sm text-gray-700"
          >
            Выйти
          </button>
        </div>
      )}
    </div>
  );
};
