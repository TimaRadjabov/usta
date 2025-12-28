"use client";

import React, { useState } from 'react';
import { useAuthStore } from '@/features/auth/model/auth-store';
import { useTranslations } from 'next-intl';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const t = useTranslations?.('Auth') as any;

  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Регистрация
  const [role, setRole] = useState<'client' | 'master'>('client');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Вход
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center text-black">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <button className="absolute right-4 top-4 text-gray-500" onClick={onClose}>×</button>

        <h3 className="text-center text-lg font-semibold mb-6">{mode === 'login' ? 'Вход на сайт' : 'Регистрация'}</h3>

        {mode === 'login' ? (
          <div className="space-y-3">
            <input
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder="Электронная почта или телефон"
              className="w-full border rounded-lg p-3 bg-gray-50"
            />

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль"
              type="password"
              className="w-full border rounded-lg p-3 bg-gray-50"
            />

            <button
              onClick={() => {
                // test admin login shortcut
                if (emailOrPhone === 'admin' && password === 'admin') {
                  const dummyUser = { id: 'admin', name: 'Administrator', phone: null } as any;
                  const token = 'token-admin';
                  // save token
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('accessToken', token);
                  }
                  // set in Zustand
                  useAuthStore.getState().setAuth(dummyUser, token);
                  // close modal
                  onClose();
                  return;
                }

                // TODO: real login flow
              }}
              className="w-full bg-green-600 text-white py-3 rounded-full font-semibold"
            >
              Войти
            </button>

            <div className="flex items-center gap-4 justify-center py-2">
              <button className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center"></button>
              <button className="w-12 h-12 rounded-full bg-white border flex items-center justify-center">G</button>
            </div>

            <p className="text-center text-sm">
              Нет учётной записи? <button onClick={() => setMode('register')} className="text-green-600 font-semibold">РЕГИСТРАЦИЯ</button>
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setRole('client')}
                className={`px-6 py-4 rounded-2xl border shadow-sm ${role === 'client' ? 'border-green-500 ring-1 ring-green-200' : 'bg-white'}`}
              >
                <div className="text-center">Я Заказчик</div>
              </button>
              <button
                onClick={() => setRole('master')}
                className={`px-6 py-4 rounded-2xl border shadow-sm ${role === 'master' ? 'border-green-500 ring-1 ring-green-200' : 'bg-white'}`}
              >
                <div className="text-center">Я Мастер</div>
              </button>
            </div>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Имя"
              className="w-full border rounded-lg p-3 bg-gray-50"
            />

            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998"
              className="w-full border rounded-lg p-3 bg-gray-50"
            />

            <div className="flex items-center gap-2">
              <input id="accept" type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
              <label htmlFor="accept" className="text-sm">Принимаю правила и условия <span className="text-blue-600">сайта</span></label>
            </div>

            <button disabled={!acceptTerms || !phone} className="w-full bg-green-600 text-white py-3 rounded-full font-semibold disabled:opacity-50">Зарегистрироваться</button>

            <p className="text-center text-sm">
              Есть учётная запись? <button onClick={() => setMode('login')} className="text-green-600 font-semibold">ВХОД</button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
