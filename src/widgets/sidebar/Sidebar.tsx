/**
 * Sidebar для главного layout
 * Содержит логотип, поиск, навигацию и профиль
 */

'use client';

import React, { useState, useEffect } from 'react';
import { ROUTES, withLocale } from '@shared/constants';
import { useLocale } from 'next-intl';
import { SearchBar } from './SearchBar';
import { Logo } from './Logo';
import { SidebarContent } from './SidebarContent';
import { LocaleSwitcher } from './LocaleSwitcher';
import Link from 'next/link';
import { AuthModal } from '@widgets/auth/AuthModal';

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const locale = useLocale();

  useEffect(() => {
    const handler = () => setAuthModalOpen(true);
    if (typeof window !== 'undefined') {
      window.addEventListener('openAuthModal', handler as EventListener);
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('openAuthModal', handler as EventListener);
      }
    };
  }, []);

  // Устанавливаем CSS-переменную с шириной сайдбара, чтобы layout мог её использовать
  useEffect(() => {
    const width = isOpen ? '16rem' : '5rem';
    try {
      document.documentElement.style.setProperty('--sidebar-width', width);
    } catch (e) {
      /* server-side safety */
    }
  }, [isOpen]);

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
      style={{ zIndex: 1000 }}
    >
      {/* Логотип и кнопка collapse */}
      <div className={`flex items-center justify-between ${isOpen ? 'p-4' : null} border-b border-gray-200`}>
        {isOpen && (
          <Link href={withLocale(ROUTES.HOME, locale)} className="text-2xl font-bold text-primary text-black">
            Usta.uz
          </Link>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className=" p-2 hover:bg-gray-100 rounded-full transition"
          aria-label="Toggle sidebar"
        >
          {isOpen ?<Logo width={60} height={60} /> : <Logo width={60} height={60} />}
        </button>
      </div>

      {/* Поисковая строка */}
      {isOpen && (
        <div className="p-4 border-b border-gray-200">
          <SearchBar />
        </div>
      )}

      {/* Навигация (только для авторизованных) */}
      <SidebarContent isOpen={isOpen} />

      {/* Переключатель языка внизу */}
      <LocaleSwitcher isOpen={isOpen} />
      {/* Модал авторизации, открывается глобальным событием */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />
    </aside>
  );
};

export default Sidebar;
