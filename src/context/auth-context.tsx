'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { clearToken, getToken, isAuthenticated, setToken } from '@/lib/auth';
import { getMe, login, register } from '@/lib/api';
import type { AuthResponse, User } from '@/lib/types';
import type { LoginInput, RegisterInput } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<AuthResponse>;
  logout: () => void;
  register: (input: RegisterInput) => Promise<AuthResponse>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUser = useCallback(async () => {
    if (!isAuthenticated()) {
      setIsLoading(false);
      return;
    }
    try {
      const u = await getMe();
      setUser(u);
    } catch {
      clearToken();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const handleLogin = useCallback(
    async (input: LoginInput): Promise<AuthResponse> => {
      const response = await login(input);
      setToken(response.token);
      setUser({
        user_id: response.user_id,
        username: response.username,
        current_streak: 0,
        last_activity_date: '',
        subscription_plan: 'free',
      });
      return response;
    },
    [],
  );

  const handleRegister = useCallback(
    async (input: RegisterInput): Promise<AuthResponse> => {
      const response = await register(input);
      setToken(response.token);
      setUser({
        user_id: response.user_id,
        username: response.username,
        current_streak: 0,
        last_activity_date: '',
        subscription_plan: 'free',
      });
      return response;
    },
    [],
  );

  const handleLogout = useCallback(() => {
    clearToken();
    setUser(null);
    setIsLoading(false);
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login: handleLogin,
    logout: handleLogout,
    register: handleRegister,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
