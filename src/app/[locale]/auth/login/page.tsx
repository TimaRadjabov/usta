"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { LoginForm } from "@/features/auth/ui/login-form";
import { OtpForm } from "@/features/auth/ui/otp-form";

export default function LoginPage() {
  // Состояние для управления шагами: 'phone' -> 'otp'
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState("");
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  // Вызывается после успешной отправки SMS в LoginForm
  const handlePhoneSuccess = (submittedPhone: string) => {
    setPhone(submittedPhone);
    setStep('otp');
  };

  // Вызывается после успешного ввода кода в OtpForm
  const handleAuthSuccess = () => {
    // Перенаправляем на выбор роли с учетом локали
    router.push(`/${locale}/profile-setup`);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-[400px]">
        {step === 'phone' ? (
          <LoginForm onNext={handlePhoneSuccess} />
        ) : (
          <div className="space-y-4">
            <OtpForm phone={phone} onSuccess={handleAuthSuccess} />
            <button 
              onClick={() => setStep('phone')}
              className="w-full text-sm text-gray-500 hover:text-blue-600 transition-colors"
            >
              ← Изменить номер телефона
            </button>
          </div>
        )}
      </div>
    </main>
  );
}