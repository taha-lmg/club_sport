// src/services/stadeService.ts
import axiosInstance from './axios';


import { Stade } from '@/types/stade';  // or relative path if not using alias

export async function getAllStades(): Promise<Stade[]> {
  const response = await axiosInstance.get('/stades');
  return response.data;
}

export const getStadeById = async (id: number): Promise<Stade> => {
  const response = await axiosInstance.get(`/stades/${id}`);
  return response.data;
};

export const createStade = async (stade: { nom: string; ville: string }): Promise<Stade> => {
  const response = await axiosInstance.post("/stades", stade);
  return response.data;
};

export const updateStade = async (id: number, stade: { nom: string; ville: string }): Promise<Stade> => {
  const response = await axiosInstance.put(`/stades/${id}`, stade);
  return response.data;
};

export const deleteStade = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/stades/${id}`);
};
