
import { Sport } from '@/types/sport';
import axiosInstance from './axios';




export const getAllSports = async (): Promise<Sport[]> => {
  try {
    const response = await axiosInstance.get('/sports');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch sports:', error);
    throw error;
  }
};

export const getSportById = async (id: number): Promise<Sport> => {
  try {
    const response = await axiosInstance.get(`/sports/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch sport ${id}:`, error);
    throw error;
  }
};

export const createSport = async (sport: Omit<Sport, 'id'>): Promise<Sport> => {
  try {
    const response = await axiosInstance.post('/sports', sport);
    return response.data;
  } catch (error) {
    console.error('Failed to create sport:', error);
    throw error;
  }
};

export const updateSport = async (id: number, sport: Partial<Sport>): Promise<Sport> => {
  try {
    const response = await axiosInstance.put(`/sports/${id}`, sport);
    return response.data;
  } catch (error) {
    console.error(`Failed to update sport ${id}:`, error);
    throw error;
  }
};

export const deleteSport = async (id: number): Promise<void> => {
  try {
    // Send the delete request to the API
    await axiosInstance.delete(`/sports/${id}`);
    console.log(`Sport with ID ${id} deleted successfully.`);
  } catch (error) {
    console.error(`Failed to delete sport with ID ${id}:`, error);
    throw new Error(`Failed to delete sport with ID ${id}`);
  }
};

