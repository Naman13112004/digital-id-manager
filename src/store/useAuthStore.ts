import { create } from 'zustand';
import { User, Session } from '@/types/auth';

interface AuthState {
  user: User | null;
  sessions: Session[];
  accessToken: string | null;
  isLoading: boolean;
  setAuth: (user: User, token: string) => void;
  setSessions: (sessions: Session[]) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  sessions: [],
  accessToken: null,
  isLoading: false,
  setAuth: (user, token) => set({ user, accessToken: token }),
  setSessions: (sessions) => set({ sessions }),
  logout: () => set({ user: null, accessToken: null, sessions: [] }),
}));