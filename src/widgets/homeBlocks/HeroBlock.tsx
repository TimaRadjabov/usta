/**
 * Героический блок (первый блок главной страницы)
 * Содержит заголовок, подзаголовок и кнопку быстрого заказа
 */

'use client';

import { Button } from '@shared/ui';

export const HeroBlock = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20 px-6 rounded-lg">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Найдите проверенного мастера для дома в Фергане
        </h1>
        
        <p className="text-lg md:text-xl mb-8 text-gray-100 leading-relaxed">
          Сантехники, электрики, отделочники. Посмотрите реальные работы, цены и отзывы. 
          Договоритесь онлайн — без звонков.
        </p>

        <Button 
          variant="secondary"
          size="lg"
          className="font-semibold"
          onClick={() => {
            // TODO: Открыть форму быстрого заказа или перейти на поиск
            console.log('Open quick order form');
          }}
        >
          📝 Форма быстрого заказа
        </Button>
      </div>
    </section>
  );
};
