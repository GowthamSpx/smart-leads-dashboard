import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { api } from '../api/client';
import { ApiResponse, User } from '../types';

interface AuthPayload {
  token: string;
  user: User;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login(email: string, password: string): Promise<void>;
  register(name: string, email: string, password: string, role: 'admin' | 'sales'): Promise<void>;
  logout(): void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(() => {
    const rawUser = localStorage.getItem('user');
    return rawUser ? (JSON.parse(rawUser) as User) : null;
  });

  const saveSession = (payload: AuthPayload) => {
    localStorage.setItem('token', payload.token);
    localStorage.setItem('user', JSON.stringify(payload.user));
    setToken(payload.token);
    setUser(payload.user);
  };

  const login = async (email: string, password: string) => {
    const { data } = await api.post<ApiResponse<AuthPayload>>('/auth/login', { email, password });
    saveSession(data.data);
  };

  const register = async (name: string, email: string, password: string, role: 'admin' | 'sales') => {
    const { data } = await api.post<ApiResponse<AuthPayload>>('/auth/register', { name, email, password, role });
    saveSession(data.data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ user, token, login, register, logout }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
