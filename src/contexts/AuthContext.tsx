
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { AuthState, LoginCredentials, User } from '@/types/auth';
import * as authService from '@/services/authService';

interface AuthContextProps {
  authState: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  isAdmin: () => boolean;
  isEntraineur: () => boolean;
  isJoueur: () => boolean;
}

const initialAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
};

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>(initialAuthState);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = authService.getCurrentUser();
        
        if (user) {
          setAuthState({
            user,
            isAuthenticated: true,
            loading: false,
            error: null,
          });
        } else {
          setAuthState({
            user: null,
            isAuthenticated: false,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        console.error('Failed to load user', error);
        setAuthState({
          user: null,
          isAuthenticated: false,
          loading: false,
          error: 'Failed to load user',
        });
      }
    };

    loadUser();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setAuthState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const user = await authService.login(credentials);
      setAuthState({
        user,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      setAuthState({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: errorMessage,
      });
      throw error;
    }
  };

  const logout = () => {
    authService.logout();
    setAuthState({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    });
  };

  const isAdmin = (): boolean => {
    return authState.user?.role === 'Admin';
  };

  const isEntraineur = (): boolean => {
    return authState.user?.role === 'Entraineur';
  };

  const isJoueur = (): boolean => {
    return authState.user?.role === 'Joueur';
  };

  const value = {
    authState,
    login,
    logout,
    isAdmin,
    isEntraineur,
    isJoueur,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
