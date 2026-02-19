import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AdminUser } from "@/types";

interface AuthState {
  token: string | null;
  admin: AdminUser | null;
  setAuth: (token: string, admin: AdminUser) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      admin: null,
      setAuth: (token, admin) => {
        localStorage.setItem("adminToken", token);
        set({ token, admin });
      },
      logout: () => {
        localStorage.removeItem("adminToken");
        set({ token: null, admin: null });
      },
      isAuthenticated: () => !!get().token,
    }),
    { name: "muktai-auth", partialize: (s) => ({ token: s.token, admin: s.admin }) }
  )
);
