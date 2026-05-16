import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../environments/environment';
import { Categorie } from '../models/categorie';

@Injectable({ providedIn: 'root' })
export class CategorieService {
  private api = `${environment.apiUrl}/categories`;
  private http = inject(HttpClient);

  getAll(): Promise<Categorie[]> {
    return firstValueFrom(this.http.get<Categorie[]>(this.api));
  }

  getById(id: number): Promise<Categorie> {
    return firstValueFrom(this.http.get<Categorie>(`${this.api}/${id}`));
  }

  ajouter(c: Partial<Categorie>): Promise<Categorie> {
    return firstValueFrom(this.http.post<Categorie>(this.api, c));
  }

  modifier(id: number, c: Partial<Categorie>): Promise<Categorie> {
    return firstValueFrom(this.http.put<Categorie>(`${this.api}/${id}`, c));
  }

  supprimer(id: number): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.api}/${id}`));
  }
}