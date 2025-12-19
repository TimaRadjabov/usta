/**
 * Блок "Популярные категории" (третий блок главной страницы)
 * Сетка категорий услуг
 */

'use client';

import Link from 'next/link';

interface Category {
  id: string;
  name: string;
  icon: string;
  count?: number;
}

const categories: Category[] = [
  { id: '1', name: 'Установка сантехники', icon: '🚿', count: 245 },
  { id: '2', name: 'Электромонтаж', icon: '⚡', count: 189 },
  { id: '3', name: 'Укладка плитки', icon: '🧱', count: 156 },
  { id: '4', name: 'Ремонт под ключ', icon: '🏠', count: 312 },
  { id: '5', name: 'Установка кондиционеров', icon: '❄️', count: 98 },
  { id: '6', name: 'Малярные работы', icon: '🎨', count: 201 },
  { id: '7', name: 'Ремонт окон', icon: '🪟', count: 134 },
  { id: '8', name: 'Монтаж дверей', icon: '🚪', count: 167 },
];

export const CategoriesBlock = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Категории услуг
        </h2>

        {/* Сетка категорий */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/search?category=${category.id}`}
              className="group bg-white rounded-lg p-6 shadow hover:shadow-lg transition border border-gray-200 text-center cursor-pointer"
            >
              {/* Иконка */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition">
                {category.icon}
              </div>

              {/* Название */}
              <h3 className="font-semibold text-sm md:text-base mb-1 text-gray-800 group-hover:text-primary transition">
                {category.name}
              </h3>

              {/* Количество мастеров */}
              {category.count && (
                <p className="text-xs text-gray-500">
                  {category.count} мастеров
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
