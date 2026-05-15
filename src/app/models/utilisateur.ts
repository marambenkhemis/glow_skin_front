export interface Utilisateur {
    id?: number;
    nom: string;
    email: string;
    password?: string;
    actif?: boolean;
    role?: 'CLIENT' | 'LIVREUR' | 'PREPARATEUR' | 'ADMIN';
}


export interface Client extends Utilisateur {
    adresse?: String;
    tel?: String;

}

export interface Livreur extends Utilisateur {
    vehicule?: String;
    disponibilite?: boolean;

}

export interface Preparateur extends Utilisateur { }

export interface LoginRequest {
    email: string;
    password: string;
}