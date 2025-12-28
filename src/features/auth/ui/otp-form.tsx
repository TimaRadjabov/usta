"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { authService } from "../api/auth.service";
import { useAuthStore } from '../model/auth-store';

interface OtpFormProps {
  phone: string;
  onSuccess: () => void; // Редирект на выбор роли или профиль
}

export const OtpForm = ({ phone, onSuccess }: OtpFormProps) => {
  const t = useTranslations("Auth");
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, watch, setValue } = useForm({
    defaultValues: { code: "" },
  });

  const codeValue = watch("code");

  // Таймер обратного отсчета для повторной отправки
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const onSubmit = async (data: { code: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      // POST /auth/verify-otp — получаем токены и user
      const resp = await authService.verifyOtp(phone, data.code);

      // Сохраняем в Zustand состояние (автологин)
      const setAuth = useAuthStore.getState().setAuth;
      if (resp?.user && resp?.accessToken) {
        setAuth(resp.user, resp.accessToken);
      }

      onSuccess();
    } catch (err) {
      setError(t("invalid_otp_error"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    try {
      await authService.sendOtp(phone); // POST /auth/send-otp
      setTimer(60);
    } catch (err) {
      setError(t("resend_error"));
    }
  };

  return (
    <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-sm">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold">{t("otp_title")}</h1>
        <p className="text-sm text-gray-500 mt-2">
          {t("otp_subtitle")} <span className="font-semibold">+{phone}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex justify-center gap-2">
          {/* Упрощенный ввод кода (можно использовать react-otp-input для UX) */}
          <input
            {...register("code")}
            type="text"
            maxLength={6}
            className="w-full h-14 text-center text-3xl font-bold tracking-[1rem] bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="000000"
            autoFocus
          />
        </div>

        {error && (
          <p className="text-center text-sm text-red-500">{error}</p>
        )}

        <button
          type="submit"
          disabled={isLoading || codeValue.length < 6}
          className="w-full py-3 bg-black text-white font-semibold rounded-xl transition-all disabled:opacity-50"
        >
          {isLoading ? t("loading") : t("verify_button")}
        </button>

        <div className="text-center">
          {timer > 0 ? (
            <p className="text-xs text-gray-400">
              {t("resend_after")} {timer}с
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-sm text-blue-600 font-medium hover:underline"
            >
              {t("resend_link")}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};