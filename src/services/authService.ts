import axiosInstance from './axios';

const AUTH_STORAGE_KEY = "authUser";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthenticatedUser {
  id: number;
  nom: string;
  email: string;
  role: string;
  // add other fields you use in Utilisateur model
}

export const login = async (credentials: LoginCredentials): Promise<AuthenticatedUser> => {
  const response = await axiosInstance.post<AuthenticatedUser>("/auth/login", credentials);
  const user = response.data;
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return user;
};

export const logout = (): void => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
};

export const getCurrentUser = (): AuthenticatedUser | null => {
  const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
  return storedUser ? JSON.parse(storedUser) : null;
};

export default {
  login,
  logout,
  getCurrentUser,
};
