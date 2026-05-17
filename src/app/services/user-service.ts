import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';
import { Livreur, Preparateur, Utilisateur } from '../models/utilisateur';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private api = `${environment.apiUrl}/users`;
  private http = inject(HttpClient);

  getAll(): Promise<Utilisateur[]> {
    return firstValueFrom(this.http.get<Utilisateur[]>(this.api));
  }

  getById(id: number): Promise<Utilisateur> {
    return firstValueFrom(this.http.get<Utilisateur>(`${this.api}/${id}`));
  }

  toggleActif(id: number): Promise<Utilisateur> {
    return firstValueFrom(
      this.http.patch<Utilisateur>(`${this.api}/${id}/toggle-actif`, {})
    );
  }

  getClients(): Promise<any[]> {
    return firstValueFrom(this.http.get<any[]>(`${this.api}/clients`));
  }

  getLivreurs(): Promise<any[]> {
    return firstValueFrom(this.http.get<any[]>(`${this.api}/livreurs`));
  }

  getPreparateurs(): Promise<any[]> {
    return firstValueFrom(this.http.get<any[]>(`${this.api}/preparateurs`));
  }

  addLivreur(l: Partial<Livreur>): Promise<any> {
    return firstValueFrom(this.http.post(`${this.api}/livreurs`, l));
  }

  updateLivreur(id: number, l: Partial<Livreur>): Promise<any> {
    return firstValueFrom(this.http.put(`${this.api}/livreurs/${id}`, l));
  }

  addPreparateur(p: Partial<Preparateur>): Promise<any> {
    return firstValueFrom(this.http.post(`${this.api}/preparateurs`, p));
  }

  updatePreparateur(id: number, p: Partial<Preparateur>): Promise<any> {
    return firstValueFrom(this.http.put(`${this.api}/preparateurs/${id}`, p));
  }

  deleteUtilisateur(id: number): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.api}/${id}`));
  }

}
