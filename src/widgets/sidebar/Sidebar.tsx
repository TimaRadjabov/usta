/**
 * Sidebar для главного layout
 * Содержит логотип, поиск, навигацию и профиль
 */

'use client';

import React, { useState, useEffect } from 'react';
import { ROUTES } from '@shared/constants';
import { SidebarNav } from './SidebarNav';
import { SearchBar } from './SearchBar';
import { Logo } from './Logo';
import { ProfileBlock } from './ProfileBlock';
import Link from 'next/link';

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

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
          <Link href={ROUTES.HOME} className="text-2xl font-bold text-primary text-black">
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

      {/* Навигация */}
      <nav className="flex-1">
        <SidebarNav isOpen={isOpen} />
      </nav>

      {/* Профиль в нижней части */}
      <ProfileBlock isOpen={isOpen} />
    </aside>
  );
};

export default Sidebar;
