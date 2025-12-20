/**
 * Навигационное меню sidebar
 */

'use client';

import React from 'react';
import { ROUTES } from '@shared/constants';
import { NavItem } from './NavItem';
import { Home, Users, Star, Plus, MessageCircle, Heart } from 'lucide-react';

interface SidebarNavProps {
  isOpen: boolean;
}

export const SidebarNav = ({ isOpen }: SidebarNavProps) => {
  const navItems = [
    {
      href: ROUTES.HOME,
      label: 'Главная',
      icon: <Home className="w-6 h-6" />,
    },
    {
      href: '/masters',
      label: 'Каталог мастеров',
      icon: <Users className="w-6 h-6" />,
    },
    /* {
      href: ROUTES.SEARCH,
      label: 'Поисковый запрос',
      icon: '🔍',
    }, */
    {
      href: '/explore',
      label: 'Интересное',
      icon: <Star className="w-6 h-6" />,
    },
    {
      href: '/create',
      label: 'Разместить анкету',
      icon: <Plus className="w-6 h-6" />,
    },
    {
      href: '/notifications',
      label: 'Сообщения',
      icon: <MessageCircle className="w-6 h-6" />,
      badge: 3,
    },
    {
      href: '/likes',
      label: 'Уведомления',
      icon: <Heart className="w-6 h-6" />,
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
