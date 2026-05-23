
import { Paiement } from '@/types/paiement';
import axiosInstance from './axios';




export const getAllPaiements = async (): Promise<Paiement[]> => {
  try {
    const response = await axiosInstance.get('/paiements');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch paiements:', error);
    throw error;
  }
};

export const getPaiementsByUser = async (userId: number): Promise<Paiement[]> => {
  try {
    const response = await axiosInstance.get(`/users/${userId}/paiements`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch paiements for user ${userId}:`, error);
    throw error;
  }
};

export const getPaiementById = async (id: number): Promise<Paiement> => {
  try {
    const response = await axiosInstance.get(`/paiements/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch paiement ${id}:`, error);
    throw error;
  }
};

export const createPaiement = async (paiement: Omit<Paiement, 'id' | 'createdAt'>): Promise<Paiement> => {
  try {
    const response = await axiosInstance.post('/paiements', paiement);
    return response.data;
  } catch (error) {
    console.error('Failed to create paiement:', error);
    throw error;
  }
};

export const updatePaiement = async (id: number, status: 'PENDING' | 'COMPLETED' | 'FAILED'): Promise<Paiement> => {
  try {
    const response = await axiosInstance.put(`/paiements/${id}`, { status });
    return response.data;
  } catch (error) {
    console.error(`Failed to update paiement ${id}:`, error);
    throw error;
  }
};
