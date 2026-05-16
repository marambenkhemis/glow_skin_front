import { Injectable, signal, computed } from '@angular/core';
import { Produit } from '../models/produit';

export interface PanierItem {
  produit: Produit;
  quantite: number;
}

@Injectable({ providedIn: 'root' })
export class PanierService {
  private _items = signal<PanierItem[]>([]);

  readonly items = this._items.asReadonly();

  readonly total = computed(() =>
    this._items().reduce((sum, i) => sum + i.produit.prix * i.quantite, 0)
  );

  readonly count = computed(() =>
    this._items().reduce((sum, i) => sum + i.quantite, 0)
  );

  ajouter(produit: Produit, quantite = 1): void {
    this._items.update(items => {
      const existing = items.find(i => i.produit.id === produit.id);
      if (existing) {
        return items.map(i =>
          i.produit.id === produit.id
            ? { ...i, quantite: i.quantite + quantite }
            : i
        );
      }
      return [...items, { produit, quantite }];
    });
  }

  retirer(produitId: number): void {
    this._items.update(items => items.filter(i => i.produit.id !== produitId));
  }

  changerQuantite(produitId: number, quantite: number): void {
    if (quantite <= 0) {
      this.retirer(produitId);
      return;
    }
    this._items.update(items =>
      items.map(i => (i.produit.id === produitId ? { ...i, quantite } : i))
    );
  }

  vider(): void {
    this._items.set([]);
  }

  contient(produitId: number): boolean {
    return this._items().some(i => i.produit.id === produitId);
  }
}