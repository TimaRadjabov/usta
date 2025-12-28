"use client";

import { useEffect } from 'react';
import { authService } from './api/auth.service';
import { useAuthStore } from './model/auth-store';

export const AuthInitializer = () => {
  const setAuth = useAuthStore((s) => s.setAuth);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    const init = async () => {
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
        if (!token) {
          // No token — ensure store is clean
          logout();
          return;
        }

        const user = await authService.getMe();
        if (user && (user as any).id) {
          setAuth(user as any, token);
        } else {
          // Token invalid or expired
          logout();
        }
      } catch (e) {
        logout();
      }
    };

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
};

export default AuthInitializer;
