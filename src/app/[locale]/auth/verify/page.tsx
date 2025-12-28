"use client";

import { useSearchParams, useRouter, useParams } from "next/navigation";
import { OtpForm } from "@/features/auth/ui/otp-form";
import { useTranslations } from "next-intl";

export default function VerifyPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations("Auth");

  // Получаем номер телефона из URL: /auth/verify?phone=998901234567
  const phone = searchParams.get("phone");

  // Если номера нет в URL, возвращаем на страницу логина
  if (!phone) {
    router.replace(`/${locale}/auth/login`);
    return null;
  }

  const handleSuccess = () => {
    // После успешного ввода кода отправляем на настройку профиля
    router.push(`/${locale}/profile-setup`);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-[400px] space-y-4">
        <OtpForm phone={phone} onSuccess={handleSuccess} />
        
        <button 
          onClick={() => router.back()}
          className="w-full text-sm text-gray-500 hover:text-blue-600 transition-colors"
        >
          ← {t("change_phone_number")}
        </button>
      </div>
    </main>
  );
}