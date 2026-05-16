import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Role, User } from '../types';
import { demoUsers } from '../mocks/users';

interface AuthState {
  user: User | null;
  role: Role;
  isAuthed: boolean;
  loginAs: (role: Role) => void;
  logout: () => void;
  setRole: (role: Role) => void;
}

// TODO[backend]: заменить mock демо-логин на реальный POST /api/auth/login,
//                токен класть в httpOnly cookie + refresh.
const AuthContext = createContext<AuthState | undefined>(undefined);

const STORAGE_KEY = 'mars-lms:auth';

function loadInitial(): { authed: boolean; role: Role } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { authed: false, role: 'employee' };
    return JSON.parse(raw);
  } catch {
    return { authed: false, role: 'employee' };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const initial = loadInitial();
  const [role, setRoleState] = useState<Role>(initial.role);
  const [authed, setAuthed] = useState<boolean>(initial.authed);

  const persist = (next: { authed: boolean; role: Role }) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const loginAs = useCallback((r: Role) => {
    setRoleState(r);
    setAuthed(true);
    persist({ authed: true, role: r });
  }, []);

  const logout = useCallback(() => {
    setAuthed(false);
    persist({ authed: false, role });
  }, [role]);

  const setRole = useCallback(
    (r: Role) => {
      setRoleState(r);
      persist({ authed, role: r });
    },
    [authed],
  );

  const value = useMemo<AuthState>(
    () => ({
      user: authed ? demoUsers[role] : null,
      role,
      isAuthed: authed,
      loginAs,
      logout,
      setRole,
    }),
    [authed, role, loginAs, logout, setRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
