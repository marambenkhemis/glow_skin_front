import { Categorie } from "./categorie";

export interface Produit {
    id : number;
    nom : string;
    description : string;
    prix : number;
    stock : number;
    promotions : number;
    tauxReduction : number;
    imageUrl : string;
    note : number;
    nombreAvis : number;
    categorie ?: Categorie;
}
