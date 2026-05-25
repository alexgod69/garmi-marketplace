import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Vendor } from '@/types';
import { MOCK_USERS, MOCK_VENDORS } from '@/lib/data';

interface AuthStore {
  user: User | null;
  vendor: Vendor | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  registerVendor: (data: Partial<Vendor> & { email: string; name: string }) => { success: boolean };
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      vendor: null,

      login: (email, _password) => {
        const user = MOCK_USERS.find((u) => u.email === email);
        if (!user) return { success: false, error: 'No account found with this email.' };
        const vendor = MOCK_VENDORS.find((v) => v.userId === user.id) ?? null;
        set({ user, vendor });
        return { success: true };
      },

      logout: () => set({ user: null, vendor: null }),

      registerVendor: (data) => {
        // In prod this would POST to API; here we just simulate success
        const newUser: User = {
          id: Math.random().toString(36).slice(2),
          name: data.name,
          email: data.email,
          role: 'vendor',
          createdAt: new Date().toISOString(),
        };
        set({ user: newUser, vendor: null });
        return { success: true };
      },
    }),
    { name: 'garmi-auth' }
  )
);
