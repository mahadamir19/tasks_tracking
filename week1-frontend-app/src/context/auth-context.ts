import { createContext } from 'react';
import type { AuthUser, LoginInput, RegisterInput } from '../types/auth';

export type StoredAuth = {
  user: AuthUser;
  accessToken: string;
};

export type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => void;
};

export const AUTH_STORAGE_KEY = 'task-manager-auth';

export const AuthContext = createContext<AuthContextValue | null>(null);
