/**
 * Навигационное меню sidebar
 */

'use client';

import React from 'react';
import { ROUTES } from '@shared/constants';
import { NavItem } from './NavItem';

interface SidebarNavProps {
  isOpen: boolean;
}

export const SidebarNav = ({ isOpen }: SidebarNavProps) => {
  const navItems = [
    {
      href: ROUTES.HOME,
      label: 'Главная',
      icon: '🏠',
    },
    {
      href: '/masters',
      label: 'Каталог мастеров',
      icon: '👥',
    },
    /* {
      href: ROUTES.SEARCH,
      label: 'Поисковый запрос',
      icon: '🔍',
    }, */
    {
      href: '/explore',
      label: 'Интересное',
      icon: '🌟',
    },
    {
      href: '/create',
      label: 'Разместить анкету',
      icon: '➕',
    },
    {
      href: '/notifications',
      label: 'Сообщения',
      icon: '💬',
      badge: 3,
    },
    {
      href: '/likes',
      label: 'Уведомления',
      icon: '❤️',
      badge: 1,
    },
  ];

  return (
    <div className="py-2">
      {navItems.map((item) => (
        <NavItem
          key={item.href}
          href={item.href}
          label={item.label}
          icon={item.icon}
          isOpen={isOpen}
          badge={(item as any).badge}
        />
      ))}
    </div>
  );
};
