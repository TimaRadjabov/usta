/**
 * Блок "Как это работает" (второй блок главной страницы)
 * Показывает 4 простых шага
 */

'use client';

import { Button } from '@shared/ui';
import { Search, Eye, MessageSquare, CheckCircle } from 'lucide-react';
import React from 'react';

interface Step {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    id: 1,
    icon: <Search className="w-12 h-12" />,
    title: 'Найдите',
    description: 'Выберите услугу и посмотрите анкеты мастеров.'
  },
  {
    id: 2,
    icon: <Eye className="w-12 h-12" />,
    title: 'Сравните',
    description: 'Изучите портфолио, отзывы и цены.'
  },
  {
    id: 3,
    icon: <MessageSquare className="w-12 h-12" />,
    title: 'Выберите',
    description: 'Напишите мастеру в чате или закажите звонок.'
  },
  {
    id: 4,
    icon: <CheckCircle className="w-12 h-12" />,
    title: 'Оплатите',
    description: 'Оплатите безопасно через платформу после работы.'
  }
];

export const HowItWorksBlock = () => {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-black">
          Заказать услугу — просто
        </h2>
        
        <p className="text-center text-black mb-12 text-lg">
          4 простых шага от поиска до выполнения
        </p>

        {/* Сетка шагов */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step) => (
            <div key={step.id} className="text-center group">
              {/* Номер и иконка */}
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-3xl font-bold text-black">
                  {step.id}
                </div>
              </div>

              {/* Иконка */}
              <div className="mb-4 text-gray-400 group-hover:text-primary transition flex justify-center">
                {step.icon}
              </div>

              {/* Текст */}
              <h3 className="font-bold text-lg mb-2 text-black">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Кнопка */}
        <div className="text-center ">
          <Button 
            variant="primary"
            size="lg"
            className="font-semibold "
            onClick={() => {
              
              console.log('view catalog');
            }}
          >
             <span className='text-black'>Посмотреть каталог</span>
          </Button>
        </div>
      </div>
    </section>
  );
};
