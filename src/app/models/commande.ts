import { LigneCommande } from "./ligne-commande";
import { Client, Livreur, Preparateur } from "./utilisateur";

export type StatutCommande =
  | 'EN_ATTENTE'
  | 'VALIDEE'
  | 'EN_PREPARATION'
  | 'PRETE'
  | 'EN_LIVRAISON'
  | 'LIVREE'
  | 'ANNULEE'
  | 'REFUSEE';
export interface Commande {
  id: number;
  reference: string;
  modePaiment: string;
  dateCommande: Date;
  lignes?: LigneCommande[];
  adresseLivraison?: string;
  statutCommande: StatutCommande;
  dateLivraison?: Date;
  montantTotal: number;
  client?: Client;
  livreur?: Livreur;
  preparateur?: Preparateur;
}
