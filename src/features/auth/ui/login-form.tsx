"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { IMaskInput } from "react-imask";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { authService } from "../api/auth.service";

// Схема валидации
const loginSchema = z.object({
  phone: z.string().min(12, { message: "invalid_phone" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginForm = ({ onNext }: { onNext: (phone: string) => void }) => {
  const t = useTranslations("Auth");
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const { handleSubmit, setValue, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { phone: "" }
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    setServerError(null);
    try {
      // Очищаем номер от маски перед отправкой (998XXXXXXXXX)
      const cleanPhone = values.phone.replace(/\D/g, "");
      await authService.sendOtp(cleanPhone); // POST /auth/send-otp
      onNext(cleanPhone);
    } catch (err) {
      setServerError(t("error_sending_sms"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-6 space-y-6 bg-white rounded-2xl shadow-sm">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">{t("login_title")}</h1>
        <p className="text-sm text-gray-500 mt-2">{t("login_subtitle")}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t("phone_label")}
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              +998
            </span>
            <IMaskInput
              mask="(00) 000-00-00"
              lazy={false}
              onAccept={(value) => setValue("phone", `998${value.replace(/\D/g, "")}`)}
              className={`w-full pl-16 pr-4 py-3 bg-gray-50 border ${
                errors.phone ? "border-red-500" : "border-gray-200"
              } rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all`}
              placeholder="(90) 123-45-67"
            />
          </div>
          {errors.phone && (
            <p className="text-xs text-red-500 mt-1">{t("invalid_phone_error")}</p>
          )}
        </div>

        {serverError && (
          <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors disabled:bg-blue-300 flex justify-center items-center"
        >
          {isLoading ? (
             <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            t("send_code")
          )}
        </button>
      </form>
    </div>
  );
};