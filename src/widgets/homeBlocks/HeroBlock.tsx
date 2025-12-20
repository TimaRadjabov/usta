/**
 * Героический блок (первый блок главной страницы)
 * Содержит заголовок, подзаголовок и кнопку быстрого заказа
 */

'use client';

import { Button } from '@shared/ui';
import { FileText } from 'lucide-react';

export const HeroBlock = () => {
  return (
    <section 
      className="text-black py-20 relative overflow-hidden"
    >
      {/* Overlay для читаемости текста */}
      <div className="absolute inset-0"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">
          Найдите проверенного мастера для дома в Фергане
        </h1>

        <p className="text-lg md:text-xl mb-8 text-gray-100 leading-relaxed">
          Сантехники, электрики, отделочники. Посмотрите реальные работы, цены и отзывы. 
          Договоритесь онлайн — без звонков.
        </p>

        <Button 
          variant="secondary"
          size="lg"
          className="font-semibold inline-flex items-center gap-2 relative z-20"
          onClick={() => {
            // TODO: Открыть форму быстрого заказа или перейти на поиск
            console.log('Open quick order form');
          }}
        >
          <FileText className="w-5 h-5 text-gray-400" />
          Форма быстрого заказа
        </Button>
      </div>
    </section>
  );
};
