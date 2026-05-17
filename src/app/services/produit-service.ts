import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Produit } from '../models/produit';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProduitService {

  private api = `${environment.apiUrl}/produits`;
  private http = inject(HttpClient);

  getAll(): Promise<Produit[]> {
    return firstValueFrom(this.http.get<Produit[]>(`${this.api}/all`));
  }

  getById(id: number): Promise<Produit> {
    return firstValueFrom(this.http.get<Produit>(`${this.api}/${id}`));
  }

  getByCategorie(catId: number): Promise<Produit[]> {
    return firstValueFrom(this.http.get<Produit[]>(`${this.api}/bycategorie/${catId}`));
  }

  search(nom: string): Promise<Produit[]> {
    return firstValueFrom(this.http.get<Produit[]>(`${this.api}/nom?nom=${nom}`));
  }

  addProduit(p: Partial<Produit>): Promise<Produit> {
    return firstValueFrom(this.http.post<Produit>(this.api, p));
  }

  updateProduit(id: number, p: Partial<Produit>): Promise<Produit> {
    return firstValueFrom(this.http.put<Produit>(`${this.api}/${id}`, p));
  }

  deleteProduit(id: number): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.api}/delete/${id}`));
  }

}
