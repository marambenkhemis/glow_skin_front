import { LigneCommande } from "./ligne-commande";

export interface CommandeRequest {
    clientId: number;
  lignes: LigneCommande[];
  adresseLivraison?: string;
   modePaiement:string;
}
