import { Produit } from "./produit";

export interface Categorie {
    id: number;
    nom?: string;
    produits?:Produit[];
}
