'use client';

import { useLocale } from 'next-intl';
import Link from 'next/link';

interface LoginButtonProps {
  isOpen: boolean;
}

export const LoginButton = ({ isOpen }: LoginButtonProps) => {
  const locale = useLocale();
  const loginPath = `/${locale}/auth/login`;

  const openModal = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('openAuthModal'));
    }
  };

  return (
    <div className="border-t border-gray-200 p-4">
      <a
        href={loginPath}
        onClick={openModal}
        className={`block text-center text-gray-700 hover:text-primary transition font-medium py-3 border-b border-gray-300 hover:border-primary ${
          !isOpen && 'text-sm'
        }`}
      >
        {isOpen ? 'Войти' : 'В'}
      </a>
    </div>
  );
};
