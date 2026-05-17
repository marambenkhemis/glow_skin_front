import { Produit } from "./produit";

export interface LigneCommande {
    produitId: number;
  quantite: number;
  produit:Produit;
}
export interface LigneRequest{
  produitId: number;
  quantite: number;
}