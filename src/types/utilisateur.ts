import { User } from './auth';

export interface Utilisateur extends User {
  motDePasse?: string; // only add this if your backend sends it (usually not ideal to expose)
}
