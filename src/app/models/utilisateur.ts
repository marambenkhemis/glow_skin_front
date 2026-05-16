export interface Utilisateur {
    id?: number;
    nom: string;
    email: string;
    password?: string;
    actif?: boolean;
    role?: 'CLIENT' | 'LIVREUR' | 'PREPARATEUR' | 'ADMIN';
}


export interface Client extends Utilisateur {
    role: 'CLIENT';
    adresse?: String;
    tel?: String;

}

export interface Livreur extends Utilisateur {
    role: 'LIVREUR';
    vehicule?: String;
    disponibilite?: boolean;

}

export interface Preparateur extends Utilisateur { 
    role: 'PREPARATEUR';
}

export interface Administrateur extends Utilisateur{
    role: 'ADMIN';
}

export interface LoginRequest {
    email: string;
    password: string;
}