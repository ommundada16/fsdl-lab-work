import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      mobile: null, // temp mobile during OTP flow

      setAuth: (user, token) => set({ user, token }),
      setMobile: (mobile) => set({ mobile }),
      updateUser: (user) => set({ user }),
      logout: () => set({ user: null, token: null, mobile: null }),
    }),
    { name: 'ecocycle-auth' }
  )
);
