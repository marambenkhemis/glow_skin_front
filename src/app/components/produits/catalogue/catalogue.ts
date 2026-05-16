import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProduitService } from '../../../services/produit-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Categorie, Produit } from '../../../models/produit';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { Navbar } from '../../navbar/navbar';

@Component({
  selector: 'app-catalogue',
  imports: [FormsModule, RouterLink, DecimalPipe, Navbar],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue implements OnInit {
  private produitService = inject(ProduitService);
  // private categorieService = inject(CategorieService);
  // panier = inject(PanierService);
  private route = inject(ActivatedRoute);

  produits = signal<Produit[]>([]);
  categories = signal<Categorie[]>([]);
  selectedCat = signal<Categorie | null>(null);
  maxPrix = 200;
  draggingId = signal<number | null>(null);

  filteredProduits = computed(() =>
    this.produits().filter(p => {
      const catOk = !this.selectedCat() || p.categorie?.id === this.selectedCat()?.id;
      const priceOk = p.prix <= this.maxPrix;
      return catOk && priceOk;
    })
  );

  async ngOnInit() {
    const produits = await this.produitService.getAll();
    this.produits.set(produits)
    this.route.queryParams.subscribe(async params => {
      if (params['q']) {
        const results = await this.produitService.search(params['q']);
        this.produits.set(results);
      }
    });

  }

  /*
    async ngOnInit() {
    const [produits, categories] = await Promise.all([
      this.produitService.getAll(),
      this.categorieService.getAll()
    ]);
    this.produits.set(produits);
    this.categories.set(categories);
    this.loading.set(false);

    this.route.queryParams.subscribe(async params => {
      if (params['q']) {
        const results = await this.produitService.search(params['q']);
        this.produits.set(results);
      }
    });
  }

  addToCart(p: Produit) {
    this.panier.ajouter(p);
    this.showToastMsg(`${p.nom} ajouté au panier !`);
  }
  */


  onDragStart(e: DragEvent, p: Produit) {
    e.dataTransfer?.setData('produit', JSON.stringify(p));
    this.draggingId.set(p.id);
  }

  onDragEnd() { this.draggingId.set(null); }

  getStars(note: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(note));
  }

}
