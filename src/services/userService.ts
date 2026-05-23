import { User } from '@/types/auth';
import axiosInstance from './axios';

export const getAllUsers = async (): Promise<User[]> => {
  try {
    const response = await axiosInstance.get('/users');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw error;
  }
};

export const getUserById = async (id: number): Promise<User> => {
  try {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch user ${id}:`, error);
    throw error;
  }
};

// ✅ Updated to accept type field
export const createUser = async (user: {
  username: string;
  name: string;
  email: string;
  password: string;
  role: string;
  type: string;
}): Promise<User> => {
  try {
    const response = await axiosInstance.post('/users', user);
    return response.data;
  } catch (error) {
    console.error('Failed to create user:', error);
    throw error;
  }
};

export const updateUser = async (
  id: number,
  user: {
    username?: string;
    name?: string;
    email?: string;
    password?: string;
    role?: string;
    type?: string;
  }
): Promise<User> => {
  try {
    const response = await axiosInstance.put(`/users/${id}`, user);
    return response.data;
  } catch (error) {
    console.error(`Failed to update user ${id}:`, error);
    throw error;
  }
};



export const deleteUser = async (userId: number) => {
  try {
    const response = await axiosInstance.delete(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to delete user ${userId}:`, error);
    throw error;
  }
};



export const getUsersByRole = async (role: string): Promise<User[]> => {
  try {
    const response = await axiosInstance.get(`/users/role/${role}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch users by role ${role}:`, error);
    throw error;
  }
};
