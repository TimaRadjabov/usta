/**
 * Блок CTA для мастеров (пятый блок главной страницы)
 * Призыв к регистрации мастеров
 */

'use client';

import { Button } from '@shared/ui';
import { UserPlus, BookOpen } from 'lucide-react';

export const MastersCtaBlock = () => {
  return (
    <section className="bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16 px-6 rounded-lg">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Вы мастер? Получайте заказы в Фергане!
        </h2>

        <p className="text-lg md:text-xl mb-8 text-slate-200 leading-relaxed">
          Разместите анкету с работами и ценами. Первые клиенты уже ждут.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="secondary"
            size="lg"
            className="font-semibold inline-flex items-center gap-2"
            onClick={() => {
              // TODO: перейти на форму регистрации мастера
              console.log('Register as master');
            }}
          >
            <UserPlus className="w-5 h-5 text-gray-400" />
            Зарегистрироваться как мастер
          </Button>

          <Button
            variant="primary"
            size="lg"
            className="font-semibold bg-white text-slate-800 hover:bg-gray-100 inline-flex items-center gap-2"
            onClick={() => {
              // TODO: перейти на информацию для мастеров
              console.log('Learn more about masters');
            }}
          >
            <BookOpen className="w-5 h-5 text-gray-400" />
            <span className='text-black'>Узнать больше</span>
          </Button>
        </div>

        {/* Дополнительная информация */}
        <div className="mt-12 grid grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold">500+</div>
            <p className="text-slate-300">Активных мастеров</p>
          </div>
          <div>
            <div className="text-3xl font-bold">2K+</div>
            <p className="text-slate-300">Заказов в месяц</p>
          </div>
          <div>
            <div className="text-3xl font-bold">₹250K</div>
            <p className="text-slate-300">Средний доход</p>
          </div>
        </div>
      </div>
    </section>
  );
};
