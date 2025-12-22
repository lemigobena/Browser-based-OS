import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  user: {
    username: string;
    avatar: string;
  } | null;
  isLocked: boolean;
  
  login: (username: string) => void;
  logout: () => void;
  lock: () => void;
  unlock: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  isLocked: false,

  login: (username) => set({
    isAuthenticated: true,
    user: { username, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}` }
  }),
  
  logout: () => set({ isAuthenticated: false, user: null }),
  lock: () => set({ isLocked: true }),
  unlock: () => set({ isLocked: false }),
}));
