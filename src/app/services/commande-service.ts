import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../environments/environment';
import { Commande,  StatutCommande } from '../models/commande';
import { CommandeRequest } from '../models/commande-request';

@Injectable({ providedIn: 'root' })
export class CommandeService {
  private api = `${environment.apiUrl}/commandes`;
  private http = inject(HttpClient);

  // ── Lecture ──────────────────────────────────────────────────────────────
  getAll(): Promise<Commande[]> {
    return firstValueFrom(this.http.get<Commande[]>(this.api));
  }

  getById(id: number): Promise<Commande> {
    return firstValueFrom(this.http.get<Commande>(`${this.api}/${id}`));
  }

  getByClient(clientId: number): Promise<Commande[]> {
    return firstValueFrom(this.http.get<Commande[]>(`${this.api}/client/${clientId}`));
  }

  getByLivreur(livreurId: number): Promise<Commande[]> {
    return firstValueFrom(this.http.get<Commande[]>(`${this.api}/livreur/${livreurId}`));
  }

  getByPreparateur(prepId: number): Promise<Commande[]> {
    return firstValueFrom(this.http.get<Commande[]>(`${this.api}/preparateur/${prepId}`));
  }

  getByStatut(statut: StatutCommande): Promise<Commande[]> {
    const params = new HttpParams().set('statut', statut);
    return firstValueFrom(this.http.get<Commande[]>(`${this.api}/statut`, { params }));
  }

  // ── Création ─────────────────────────────────────────────────────────────
  creerCommande(req: CommandeRequest): Promise<Commande> {
    return firstValueFrom(this.http.post<Commande>(this.api, req));
  }

  // ── Préparation ───────────────────────────────────────────────────────────
  assignerPreparateur(id: number, prepId: number): Promise<Commande> {
    return firstValueFrom(
      this.http.put<Commande>(`${this.api}/${id}/assigner-preparateur/${prepId}`, {})
    );
  }

  commencerPreparation(id: number): Promise<Commande> {
    return firstValueFrom(
      this.http.put<Commande>(`${this.api}/commencer-preparation/${id}`, {})
    );
  }

  marquerPrete(id: number): Promise<Commande> {
    return firstValueFrom(this.http.put<Commande>(`${this.api}/prete/${id}`, {}));
  }

  // ── Livraison ─────────────────────────────────────────────────────────────
  assignerLivreur(id: number, livreurId: number): Promise<Commande> {
    return firstValueFrom(
      this.http.put<Commande>(`${this.api}/${id}/assigner-livreur/${livreurId}`, {})
    );
  }

  demarrerLivraison(id: number): Promise<Commande> {
    return firstValueFrom(
      this.http.put<Commande>(`${this.api}/demarrer-livraison/${id}`, {})
    );
  }

  confirmerLivraison(id: number, confirme: boolean): Promise<Commande> {
    const params = new HttpParams().set('confirme', String(confirme));
    return firstValueFrom(
      this.http.put<Commande>(`${this.api}/confirmer-livraison/${id}`, {}, { params })
    );
  }

  refuserCommande(id: number): Promise<Commande> {
    return firstValueFrom(this.http.put<Commande>(`${this.api}/refuser/${id}`, {}));
  }

  // ── Validation / Annulation ───────────────────────────────────────────────
  valider(id: number): Promise<Commande> {
    return firstValueFrom(this.http.put<Commande>(`${this.api}/valider/${id}`, {}));
  }

  annuler(id: number): Promise<Commande> {
    return firstValueFrom(this.http.put<Commande>(`${this.api}/annuler/${id}`, {}));
  }
}