
export type UserRole = 'Admin' | 'Entraineur' | 'Joueur';

export interface User {
  id: number;
  username: string;
  name: string;
  role: UserRole;
  email: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  username: string;
  password: string;
}
