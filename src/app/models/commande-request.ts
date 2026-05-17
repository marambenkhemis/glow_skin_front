import {  LigneRequest } from "./ligne-commande";

export interface CommandeRequest {
  clientId: number;
  lignes: LigneRequest[];
  adresseLivraison?: string;
  modePaiement: string;
}
