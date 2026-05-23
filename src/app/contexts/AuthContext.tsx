import { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login logic
    await new Promise(resolve => setTimeout(resolve, 500));

    // For demo: admin@shop.com = admin, any other email = user
    const mockUser: User = {
      id: email === 'admin@shop.com' ? 'admin-1' : 'user-1',
      name: email === 'admin@shop.com' ? 'Admin User' : email.split('@')[0],
      email,
      role: email === 'admin@shop.com' ? 'admin' : 'user'
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return true;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Mock registration logic
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role: 'user'
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAdmin: user?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
