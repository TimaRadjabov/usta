/**
 * Sidebar для главного layout
 * Содержит логотип, поиск, навигацию и профиль
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@shared/constants';
import { SidebarNav } from './SidebarNav';
import { SearchBar } from './SearchBar';

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
      style={{ zIndex: 1000 }}
    >
      {/* Логотип и кнопка collapse */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {isOpen && (
          <Link href={ROUTES.HOME} className="text-2xl font-bold text-primary">
            Usta.uz
          </Link>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-gray-100 rounded-full transition"
          aria-label="Toggle sidebar"
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

      {/* Поисковая строка */}
      {isOpen && (
        <div className="p-4 border-b border-gray-200">
          <SearchBar />
        </div>
      )}

      {/* Навигация */}
      <nav className="flex-1 overflow-y-auto">
        <SidebarNav isOpen={isOpen} />
      </nav>

      {/* Профиль в нижней части */}
      <div className="border-t border-gray-200 p-4">
        <Link
          href={ROUTES.MY_PROFILE}
          className={`flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition ${
            !isOpen && 'justify-center'
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-sm font-bold">
            👤
          </div>
          {isOpen && <span className="font-medium">Профиль</span>}
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
