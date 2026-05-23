export interface Stade {
  id: number;
  nom: string;
  ville: string;
  capacite?: number; // optional if your API returns this field sometimes
}