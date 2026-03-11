import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API Call
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsLoading(false);
        // Mock Login Logic
        if (email === 'student@orbit.edu' && password === 'password') {
          setUser({
            id: '1',
            name: 'Arjun Sharma',
            email: 'student@orbit.edu',
            role: 'student'
          });
          resolve(true);
        } else if (email === 'admin@orbit.edu' && password === 'admin') {
           setUser({
            id: '2',
            name: 'Admin User',
            email: 'admin@orbit.edu',
            role: 'admin'
          });
          resolve(true);
        } else {
          resolve(false);
        }
      }, 1500);
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
