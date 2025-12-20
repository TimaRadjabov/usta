/**
 * Компонент для элементов навигации в sidebar
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@shared/constants';

interface NavItemProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  isOpen: boolean;
  badge?: number;
}

export const NavItem = ({ href, label, icon, isOpen, badge }: NavItemProps) => {
  return (
    <Link
      href={href}
      className={`flex items-center gap-4 px-4 py-3 hover:bg-gray-100 transition relative group ${
        !isOpen && 'justify-center'
      }`}
    >
      <div className="relative text-gray-400 group-hover:text-primary transition">
        {icon}
        {badge !== undefined && badge > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {badge}
          </span>
        )}
      </div>
      {isOpen && <span className="font-medium text-gray-800">{label}</span>}
      {!isOpen && (
        <div className="absolute left-20 bg-gray-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap">
          {label}
        </div>
      )}
    </Link>
  );
};
