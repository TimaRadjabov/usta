"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { UserRole } from "../../user/model/types";
import { api } from "@shared/api";

interface RoleSelectorProps {
  userId: string;
  onComplete: () => void;
}

export const RoleSelector = ({ userId, onComplete }: RoleSelectorProps) => {
  const t = useTranslations("Auth");
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelection = async (role: UserRole) => {
    setSelectedRole(role);
    setIsLoading(true);
    try {
      // PATCH /users/:id — обновить профиль выбранной ролью
      await api.patch(`/users/${userId}`, { role });
      onComplete();
    } catch (error) {
      console.error("Failed to update role", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">{t("choose_role_title")}</h1>
        <p className="text-gray-500 mt-2">{t("choose_role_subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Карточка Клиента */}
        <button
          onClick={() => handleSelection("client")}
          disabled={isLoading}
          className={`flex flex-col items-center p-8 rounded-2xl border-2 transition-all ${
            selectedRole === "client" 
              ? "border-blue-600 bg-blue-50" 
              : "border-gray-100 bg-white hover:border-blue-200"
          }`}
        >
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-3xl">
            🏠
          </div>
          <h3 className="text-xl font-bold mb-2">{t("role_client_title")}</h3>
          <p className="text-sm text-gray-500 text-center">
            {t("role_client_description")}
          </p>
        </button>

        {/* Карточка Мастера */}
        <button
          onClick={() => handleSelection("master")}
          disabled={isLoading}
          className={`flex flex-col items-center p-8 rounded-2xl border-2 transition-all ${
            selectedRole === "master" 
              ? "border-orange-600 bg-orange-50" 
              : "border-gray-100 bg-white hover:border-orange-200"
          }`}
        >
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-3xl">
            🛠️
          </div>
          <h3 className="text-xl font-bold mb-2">{t("role_master_title")}</h3>
          <p className="text-sm text-gray-500 text-center">
            {t("role_master_description")}
          </p>
        </button>
      </div>

      {isLoading && (
        <div className="mt-8 text-center text-blue-600 font-medium animate-pulse">
          {t("setting_up_profile")}...
        </div>
      )}
    </div>
  );
};