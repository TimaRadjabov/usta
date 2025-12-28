'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface LocaleSwitcherProps {
  isOpen: boolean;
}

const languages = [
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'uz', name: "O'zbekcha", flag: '🇺🇿' },
];

export const LocaleSwitcher = ({ isOpen }: LocaleSwitcherProps) => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentLanguage = languages.find(l => l.code === locale) || languages[0];

  const switchLocale = (newLocale: string) => {
    if (newLocale === locale) return;

    // Заменяем текущую локаль на новую в пути
    // Путь: /ru/path → /uz/path
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname);
    setIsDropdownOpen(false);
  };

  return (
    <div className={`border-t border-gray-200 p-3 relative`}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="w-full flex items-center justify-between px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition font-medium text-gray-800"
      >
        <span>{currentLanguage.code.toUpperCase()}</span>
        <ChevronDown size={16} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown меню */}
      {isDropdownOpen && (
        <div className="absolute bottom-full left-3 right-3 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => switchLocale(lang.code)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition first:rounded-t-lg last:rounded-b-lg ${
                lang.code === locale ? 'bg-gray-50' : ''
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
              <span className="font-medium text-gray-800">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
