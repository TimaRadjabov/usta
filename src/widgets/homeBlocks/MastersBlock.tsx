/**
 * Блок "Проверенные мастера" (четвёртый блок главной страницы)
 * Карточки мастеров с рейтингом и преимуществами
 */

'use client';

import Link from 'next/link';
import { Button } from '@shared/ui';

interface Master {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  avatar: string;
  advantage: string;
}

const topMasters: Master[] = [
  {
    id: '1',
    name: 'Иброхим С.',
    specialty: 'Сантехник',
    rating: 4.9,
    reviewsCount: 127,
    avatar: '👨‍🔧',
    advantage: 'Выезд за 60 минут'
  },
  {
    id: '2',
    name: 'Азиз Э.',
    specialty: 'Электрик',
    rating: 4.8,
    reviewsCount: 95,
    avatar: '👨‍💼',
    advantage: 'Гарантия 2 года'
  },
  {
    id: '3',
    name: 'Диловар М.',
    specialty: 'Отделочник',
    rating: 5.0,
    reviewsCount: 156,
    avatar: '👨‍🏭',
    advantage: '140+ объектов'
  },
  {
    id: '4',
    name: 'Шокир Р.',
    specialty: 'Плотник',
    rating: 4.7,
    reviewsCount: 82,
    avatar: '👨‍🔨',
    advantage: 'Сметы бесплатно'
  },
  {
    id: '5',
    name: 'Фарход П.',
    specialty: 'Электрик',
    rating: 4.9,
    reviewsCount: 103,
    avatar: '⚡👨',
    advantage: 'Цены гарантированы'
  },
  {
    id: '6',
    name: 'Оксана К.',
    specialty: 'Дизайнер',
    rating: 4.8,
    reviewsCount: 67,
    avatar: '👩‍🎨',
    advantage: '3D визуализация'
  },
];

export const MastersBlock = () => {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">
          Популярные мастера в Фергане
        </h2>

        {/* Сетка карточек мастеров */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topMasters.map((master) => (
            <div
              key={master.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition border border-gray-200 p-6"
            >
              {/* Аватар */}
              <div className="text-6xl mb-4 text-center">{master.avatar}</div>

              {/* Имя и специальность */}
              <h3 className="text-xl font-bold mb-1 text-black">{master.name}</h3>
              <p className="text-gray-600 mb-4">{master.specialty}</p>

              {/* Рейтинг и отзывы */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {'⭐'.repeat(Math.floor(master.rating))}
                </div>
                <span className="font-semibold text-gray-800">
                  {master.rating}
                </span>
                <span className="text-gray-500 text-sm">
                  ({master.reviewsCount})
                </span>
              </div>

              {/* Преимущество */}
              <div className="bg-blue-50 border border-blue-200 rounded px-3 py-2 mb-6 text-center">
                <p className="text-sm font-medium text-blue-900">
                  {master.advantage}
                </p>
              </div>

              {/* Кнопка */}
              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  // TODO: перейти на профиль мастера
                  console.log(`Open master profile: ${master.id}`);
                }}
              >
                <span className='text-black'>Посмотреть профиль</span>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
