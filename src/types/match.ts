// @/types/match.ts

import { Equipe } from './equipe';

export type MatchStatus = 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';

export interface Stade {
  id: number;
  nom: string;
  // add other fields if needed
}

export interface Match {
  id: number;
  date: string;
  lieu: string | null;
  status: MatchStatus;
  scoreA: number | null;
  scoreB: number | null;
  equipe1Nom: string;
  equipe2Nom: string;
  sportNom?: string | null;
  stade?: {
    id: number;
    nom: string;
  } | null;
}

