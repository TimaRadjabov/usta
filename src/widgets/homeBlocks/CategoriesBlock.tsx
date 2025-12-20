/**
 * Блок "Категории услуг" (третий блок главной страницы)
 * Сетка категорий с иконками lucide
 */

'use client';

import Link from 'next/link';
import {
  Wrench,
  Zap,
  Hammer,
  Home,
  Wind,
  Paintbrush,
  Frame,
  DoorOpen,
  Code,
  Camera,
  Briefcase,
  Users,
} from 'lucide-react';

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

const categories: Category[] = [
  {
    id: '1',
    name: 'Установка сантехники',
    icon: <Wrench className="w-8 h-8" />,
  },
  {
    id: '2',
    name: 'Электромонтаж',
    icon: <Zap className="w-8 h-8" />,
  },
  {
    id: '3',
    name: 'Укладка плитки',
    icon: <Hammer className="w-8 h-8" />,
  },
  {
    id: '4',
    name: 'Ремонт под ключ',
    icon: <Home className="w-8 h-8" />,
  },
  {
    id: '5',
    name: 'Установка кондиционеров',
    icon: <Wind className="w-8 h-8" />,
  },
  {
    id: '6',
    name: 'Малярные работы',
    icon: <Paintbrush className="w-8 h-8" />,
  },
  {
    id: '7',
    name: 'Ремонт окон',
    icon: <Frame className="w-8 h-8" />,
  },
  {
    id: '8',
    name: 'Монтаж дверей',
    icon: <DoorOpen className="w-8 h-8" />,
  },
  /* {
    id: '9',
    name: 'Разработка ПО',
    icon: <Code className="w-8 h-8" />,
  },
  {
    id: '10',
    name: 'Фото и видеосъёмка',
    icon: <Camera className="w-8 h-8" />,
  },
  {
    id: '11',
    name: 'Консультации',
    icon: <Briefcase className="w-8 h-8" />,
  },
  {
    id: '12',
    name: 'Репетиторство',
    icon: <Users className="w-8 h-8" />,
  }, */
];

export const CategoriesBlock = () => {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-black">
          Категории услуг
        </h2>
        
        <p className="text-center text-gray-600 mb-12 text-lg">
          с честными отзывами в категориях:
        </p>

        {/* Сетка категорий */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/search?category=${category.id}`}
              className="group flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition cursor-pointer"
            >
              {/* Иконка */}
              <div className="mb-4 text-gray-400 group-hover:text-primary transition">
                {category.icon}
              </div>

              {/* Название */}
              <h3 className="font-semibold text-sm md:text-base text-gray-800 group-hover:text-primary transition line-clamp-2">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
