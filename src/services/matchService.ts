
import { Match } from '@/types/match';
import axiosInstance from './axios';



export const getAllMatches = async (): Promise<Match[]> => {
  try {
    const response = await axiosInstance.get('/matches');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch matches:', error);
    throw error;
  }
};

export const getMatchById = async (id: number): Promise<Match> => {
  try {
    const response = await axiosInstance.get(`/matches/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch match ${id}:`, error);
    throw error;
  }
};

export const createMatch = async (match: Omit<Match, 'id'>): Promise<Match> => {
  try {
    const response = await axiosInstance.post('/matches', match);
    return response.data;
  } catch (error) {
    console.error('Failed to create match:', error);
    throw error;
  }
};

export const updateMatch = async (id: number, match: Partial<Match>): Promise<Match> => {
  try {
    const response = await axiosInstance.put(`/matches/${id}`, match);
    return response.data;
  } catch (error) {
    console.error(`Failed to update match ${id}:`, error);
    throw error;
  }
};

export const updateMatchResult = async (id: number, scoreA: number, scoreB: number): Promise<Match> => {
  try {
    const response = await axiosInstance.put(`/matches/${id}/result`, { scoreA, scoreB });
    return response.data;
  } catch (error) {
    console.error(`Failed to update match result ${id}:`, error);
    throw error;
  }
};

export const deleteMatch = async (id: number): Promise<void> => {
  try {
    await axiosInstance.delete(`/matches/${id}`);
  } catch (error) {
    console.error(`Failed to delete match ${id}:`, error);
    throw error;
  }
};
