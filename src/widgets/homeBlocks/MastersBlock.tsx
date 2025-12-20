/**
 * Блок "Отзывы об исполнителях" (четвёртый блок главной страницы)
 * Карусель отзывов с услугами, ценами и профилями выполнителей
 */

'use client';

import React, { useState } from 'react';

interface Review {
  id: string;
  serviceName: string;
  price: number;
  description: string;
  executorName: string;
  executorRating: number;
  executorTasksCompleted: number;
  executorAvatar: string;
  date: string;
}

const reviews: Review[] = [
  {
    id: '1',
    serviceName: 'Выполнить и доставить заказ из аптеки',
    price: 500,
    description: 'Четко, вежливо, с сообщением всех промежуточных этапов заказания. Живу в несколько теплый линолевый период!',
    executorName: 'Кирилл П.',
    executorRating: 5,
    executorTasksCompleted: 2590,
    executorAvatar: '👨‍💼',
    date: '19 октября 2021 г'
  },
  {
    id: '2',
    serviceName: 'Репетитор по математике 7-8 класс',
    price: 1145,
    description: 'Прекрасный преподаватель. Сразу нашла общий язык с ребенком. Объясняет все доступно. Ребенок доволен.',
    executorName: 'Анастасия К.',
    executorRating: 5,
    executorTasksCompleted: 42,
    executorAvatar: '👩‍🏫',
    date: '24 сентября 2021 г'
  },
  {
    id: '3',
    serviceName: 'Нужно сделать логотип',
    price: 2255,
    description: 'Лайсан разработала для меня логотип, предоставила 6 разных вариантов. Сделала все очень быстро и красиво. Спасибо больше!',
    executorName: 'Лайсан З.',
    executorRating: 4.9,
    executorTasksCompleted: 899,
    executorAvatar: '👩‍🎨',
    date: '10 августа 2021 г'
  },
  {
    id: '4',
    serviceName: 'Генеральная уборка евротёшки',
    price: 2500,
    description: 'Очень аккуратная девушка. Очень быстро и мастерски переделала. 24 января 2021 г',
    executorName: 'Татьяна К.',
    executorRating: 4.8,
    executorTasksCompleted: 32,
    executorAvatar: '👩‍🧹',
    date: '30 марта 2021 г'
  },
  {
    id: '5',
    serviceName: 'Перевести вещи на новую квартиру',
    price: 2000,
    description: 'Супер, рекомендую! Очень быстро и комфортно переехали.',
    executorName: 'Сергей З.',
    executorRating: 5,
    executorTasksCompleted: 306,
    executorAvatar: '👨‍🚚',
    date: '9 сентября 2021 г'
  },
];

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-sm">
          {i < fullStars ? '★' : i === fullStars && hasHalfStar ? '⭐' : '☆'}
        </span>
      ))}
    </div>
  );
};

export const MastersBlock = () => {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('reviews-carousel');
    if (container) {
      const scrollAmount = 400;
      const newPosition = direction === 'right' 
        ? scrollPosition + scrollAmount 
        : scrollPosition - scrollAmount;
      container.scrollLeft = newPosition;
      setScrollPosition(newPosition);
    }
  };

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">
          Отзывы об исполнителях
        </h2>

        {/* Карусель отзывов */}
        <div className="relative">
          <div
            id="reviews-carousel"
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 hide-scrollbar"
            style={{ scrollBehavior: 'smooth' }}
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex-shrink-0 w-96 bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition"
              >
                {/* Название услуги */}
                <h3 className="font-bold text-lg mb-2 text-black line-clamp-2">
                  {review.serviceName}
                </h3>

                {/* Цена */}
                <div className="mb-4">
                  <span className="text-2xl font-bold text-primary mr-2">
                    {review.price} Р
                  </span>
                  <span className="text-sm text-gray-500">оплата наличными</span>
                </div>

                {/* Описание */}
                <p className="text-gray-700 text-sm mb-6 line-clamp-3">
                  {review.description}
                </p>

                {/* Профиль исполнителя */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  {/* Аватар */}
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-2xl flex-shrink-0">
                    {review.executorAvatar}
                  </div>

                  {/* Информация об исполнителе */}
                  <div className="flex-1">
                    <p className="font-semibold text-black text-sm">
                      {review.executorName}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      {renderStars(review.executorRating)}
                      <span className="text-xs text-gray-600">
                        Выполнила {review.executorTasksCompleted} заданий
                      </span>
                    </div>
                  </div>
                </div>

                {/* Дата */}
                <p className="text-xs text-gray-500 mt-3">{review.date}</p>
              </div>
            ))}
          </div>

          {/* Кнопки навигации */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/3 -translate-y-1/2 -translate-x-6 bg-gray-200 hover:bg-gray-300 rounded-full w-10 h-10 flex items-center justify-center transition z-10"
            aria-label="Scroll left"
          >
            ◀
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-6 bg-gray-200 hover:bg-gray-300 rounded-full w-10 h-10 flex items-center justify-center transition z-10"
            aria-label="Scroll right"
          >
            ▶
          </button>
        </div>
      </div>

      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};
