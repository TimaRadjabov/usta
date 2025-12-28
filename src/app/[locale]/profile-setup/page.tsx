"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { RoleSelector } from "@/features/auth/ui/role-selector";
import { useAuthStore } from "@/features/auth/model/auth-store";

export default function ProfileSetupPage() {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;
  
  // Берем данные о пользователе из нашего Zustand стора
  const { user, isAuth } = useAuthStore();

  // Защита страницы: если пользователь не авторизован, отправляем на логин
  useEffect(() => {
    if (!isAuth) {
      router.replace(`/${locale}/auth/login`);
    }
  }, [isAuth, router, locale]);

  const handleComplete = () => {
    // Эта функция вызывается после того, как роль успешно сохранена в БД через RoleSelector
    if (user?.role === 'master') {
      // Если мастер — отправляем заполнять анкету (Неделя 2-3)
      router.push(`/${locale}/master/onboarding`);
    } else {
      // Если клиент — отправляем искать мастеров (Неделя 3-4)
      router.push(`/${locale}/catalog`);
    }
  };

  if (!isAuth) return null; // Предотвращаем мерцание контента при редиректе

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="bg-white rounded-3xl shadow-sm p-8 md:p-12">
          {/* Передаем ID пользователя для PATCH запроса */}
          <RoleSelector 
            userId={user?.id || ""} 
            onComplete={handleComplete} 
          />
        </div>
      </div>
    </main>
  );
}