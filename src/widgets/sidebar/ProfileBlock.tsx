/**
 * Блок профиля в нижней части sidebar
 */

'use client';

import Link from 'next/link';
import { ROUTES } from '@shared/constants';

interface ProfileBlockProps {
  isOpen: boolean;
  userAvatar?: string;
  userName?: string;
}

export const ProfileBlock = ({ 
  isOpen, 
  userAvatar,
  userName = 'Профиль'
}: ProfileBlockProps) => {
  return (
    <div className="border-t border-gray-200 p-4">
      <Link
        href={ROUTES.MY_PROFILE}
        className={`flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition group ${
          !isOpen && 'justify-center'
        }`}
      >
        {userAvatar ? (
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
    </div>
  );
};
