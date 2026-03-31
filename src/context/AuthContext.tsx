import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  canViewRegion: (regionId: string) => boolean;
  canViewAllRegions: () => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const mockUsers: User[] = [
  { id: '1', name: 'Resident', role: 'user', registeredRegionId: 'thane', registeredLocalAreaId: 'rabodi' },
  { id: '2', name: 'Admin', role: 'admin', registeredRegionId: 'thane' },
  { id: '3', name: 'NM Team', role: 'nmconnect_team', registeredRegionId: 'thane' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (selectedUser: User) => {
    setUser(selectedUser);
  };

  const logout = () => {
    setUser(null);
  };

  const canViewRegion = (regionId: string): boolean => {
    if (!user) return false;
    if (user.role === 'admin' || user.role === 'nmconnect_team') return true;
    return user.registeredRegionId === regionId;
  };

  const canViewAllRegions = (): boolean => {
    if (!user) return false;
    return user.role === 'admin' || user.role === 'nmconnect_team';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, canViewRegion, canViewAllRegions }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

export { mockUsers };
