import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Client, LoginRequest, Utilisateur } from '../models/utilisateur';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = `${environment.apiUrl}/auth`;
  private http = inject(HttpClient);

  login(data: LoginRequest): Promise<Utilisateur> {
    return firstValueFrom(this.http.post<Utilisateur>(`${this.api}/login`, data)); //firstValueFrom est utilisé pour convertir un Observable en une Promise.
  }

  register(data: Client): Promise<Utilisateur> {
    return firstValueFrom(this.http.post<Utilisateur>(`${this.api}/register`, data));
  }

  setUser(user: Utilisateur) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser(): Utilisateur | null {
    return JSON.parse(localStorage.getItem('user') || 'null');
  }

  isAdmin(): boolean { return this.getUser()?.role === 'ADMIN'; }

  isClient(): boolean { return this.getUser()?.role === 'CLIENT' }

  isLivreur(): boolean { return this.getUser()?.role === 'LIVREUR' }

  isPreparateur(): boolean { return this.getUser()?.role === 'PREPARATEUR' }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }


  logout() {
    localStorage.removeItem('user');
  }

}
