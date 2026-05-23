
import { Equipe } from '@/types/equipe';
import axiosInstance from './axios';
import { User } from '@/types/auth';



export const getAllEquipes = async (): Promise<Equipe[]> => {
  try {
    const response = await axiosInstance.get('/equipes');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch equipes:', error);
    throw error;
  }
};

export const getEquipeById = async (id: number): Promise<Equipe> => {
  const response = await axiosInstance.get(`/equipes/${id}`);
  const data = response.data;

  return {
    id: data.id,
    name: data.name, // ✅ backend uses "name" not "nom"
    sportId: data.sportId, // ✅ direct IDs and names are returned
    sportName: data.sportName,
    entraineurId: data.entraineurId,
    entraineurName: data.entraineurName,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
};




export const createEquipe = async (equipe: {
  name: string;
  sportId: number;
  entraineurId: number;
}) => {
  console.log('Sending data to backend:', equipe);
  return axiosInstance.post('/equipes', equipe, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};


export const updateEquipe = async (id: number, equipe: Partial<Equipe>): Promise<Equipe> => {
  try {
    const payload = {
      name: equipe.name,
      sportId: equipe.sportId,
      entraineurId: equipe.entraineurId,
    };

    const response = await axiosInstance.put(`/equipes/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error(`Failed to update equipe ${id}:`, error);
    throw error;
  }
};



export const deleteEquipe = async (id: number): Promise<void> => {
  try {
    await axiosInstance.delete(`/equipes/${id}`);
  } catch (error) {
    console.error(`Failed to delete equipe ${id}:`, error);
    throw error;
  }
};

export const updateEquipeJoueurs = (id: number, joueurIds: number[]) => {
  return axiosInstance.put(`/equipes/${id}/joueurs`, joueurIds);
};




export const removePlayerFromTeam = async (equipeId: number, joueurId: number): Promise<void> => {
  try {
    await axiosInstance.delete(`/equipes/${equipeId}/joueurs/${joueurId}`);
  } catch (error) {
    console.error(`Failed to remove player ${joueurId} from team ${equipeId}:`, error);
    throw error;
  }
};

export const getEquipeJoueurs = async (equipeId: number): Promise<User[]> => {
  const response = await axiosInstance.get(`/equipes/${equipeId}/joueurs`);
  return response.data;
};

