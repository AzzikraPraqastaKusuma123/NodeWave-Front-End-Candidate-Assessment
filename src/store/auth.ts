import { create } from "zustand";
import { persist } from "zustand/middleware";

// Tipe data untuk user dan state
type User = {
  id: string;
  email: string;
  name: string;
};

type AuthState = {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  clearAuth: () => void;
};

// Buat store dengan persist middleware
export const useAuthStore = create(
  persist<AuthState>(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token, user) => set({ token, user }),
      clearAuth: () => set({ token: null, user: null }),
    }),
    {
      name: "auth-storage", // Nama key di localStorage
    }
  )
);