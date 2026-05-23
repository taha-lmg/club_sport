import { User } from "./auth";

export interface Equipe {
  id: number;
  name: string;
  sportId: number;
  sportName?: string;
  entraineurId: number;
  entraineurName?: string;
  joueurs?: User[];
  createdAt: string; // <- ensure this is present
  updatedAt: string; // <- and this too
}

