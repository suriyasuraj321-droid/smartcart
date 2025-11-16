import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { User } from '../types';

type AuthContextType = {
  user: User | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  requestPasswordReset: (email: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  changePassword: (current: string, next: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  type StoredUser = { email: string; passwordHash: string };

  const readUsers = (): StoredUser[] => {
    try {
      const raw = localStorage.getItem('users');
      return raw ? JSON.parse(raw) as StoredUser[] : [];
    } catch {
      return [];
    }
  };

  const writeUsers = (users: StoredUser[]) => {
    localStorage.setItem('users', JSON.stringify(users));
  };

  const toHex = (buffer: ArrayBuffer): string => {
    const bytes = new Uint8Array(buffer);
    return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const hashPassword = async (password: string): Promise<string> => {
    const enc = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest('SHA-256', enc);
    return toHex(digest);
  };

  useEffect(() => {
    const raw = localStorage.getItem('auth_user');
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as User;
        setUser(parsed);
      } catch {}
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    const users = readUsers();
    const pwHash = await hashPassword(password || '');
    const found = users.find(u => u.email === email && u.passwordHash === pwHash);
    if (!found) {
      throw new Error('Invalid email or password');
    }
    const u = { email };
    localStorage.setItem('auth_user', JSON.stringify(u));
    setUser(u);
  };

  const signOut = () => {
    localStorage.removeItem('auth_user');
    setUser(null);
  };

  const requestPasswordReset = async (email: string) => {
    localStorage.setItem('reset_request', JSON.stringify({ email, at: Date.now() }));
  };

  const signUp = async (email: string, password: string) => {
    const users = readUsers();
    if (users.some(u => u.email === email)) {
      throw new Error('Account already exists');
    }
    const pwHash = await hashPassword(password || '');
    const newUsers = [{ email, passwordHash: pwHash }, ...users];
    writeUsers(newUsers);
    const u = { email };
    localStorage.setItem('auth_user', JSON.stringify(u));
    setUser(u);
  };

  const changePassword = async (current: string, next: string) => {
    if (!user) throw new Error('Not signed in');
    const users = readUsers();
    const idx = users.findIndex(u => u.email === user.email);
    if (idx === -1) throw new Error('Account not found');
    const currentHash = await hashPassword(current || '');
    if (users[idx].passwordHash && users[idx].passwordHash !== currentHash) {
      throw new Error('Current password is incorrect');
    }
    const nextHash = await hashPassword(next || '');
    users[idx] = { email: user.email, passwordHash: nextHash };
    writeUsers(users);
  };

  const value = useMemo(() => ({ user, signIn, signOut, requestPasswordReset, signUp, changePassword }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('AuthContext not found');
  return ctx;
};

export default AuthProvider;