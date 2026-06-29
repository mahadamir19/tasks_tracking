import { useMemo, useState, type ReactNode } from 'react';
import { loginUser, registerUser } from '../api/auth';
import { AUTH_STORAGE_KEY, AuthContext, type StoredAuth } from './auth-context';
import type { LoginInput, RegisterInput } from '../types/auth';

function getStoredAuth(): StoredAuth | null {
  const storedValue = localStorage.getItem(AUTH_STORAGE_KEY);

  if (!storedValue) {
    return null;
  }

  try {
    return JSON.parse(storedValue) as StoredAuth;
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [auth, setAuth] = useState<StoredAuth | null>(() => getStoredAuth());

  const login = async (input: LoginInput) => {
    const response = await loginUser(input);

    const nextAuth: StoredAuth = {
      user: response.data.user,
      accessToken: response.data.accessToken,
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
    setAuth(nextAuth);
  };

  const register = async (input: RegisterInput) => {
    const response = await registerUser(input);

    const nextAuth: StoredAuth = {
      user: response.data.user,
      accessToken: response.data.accessToken,
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
    setAuth(nextAuth);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuth(null);
  };

  const value = useMemo(
    () => ({
      user: auth?.user ?? null,
      accessToken: auth?.accessToken ?? null,
      isAuthenticated: Boolean(auth?.accessToken),
      login,
      register,
      logout,
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
