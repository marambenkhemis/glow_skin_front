import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProduitService } from '../../../services/produit-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Produit } from '../../../models/produit';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgClass } from '@angular/common';
import { Navbar } from '../../navbar/navbar';
import { CategorieService } from '../../../services/categorie-service';
import { PanierService } from '../../../services/panier-service';
import { Categorie } from '../../../models/categorie';

@Component({
  selector: 'app-catalogue',
  imports: [FormsModule, RouterLink, DecimalPipe, Navbar],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue implements OnInit {
  private produitService = inject(ProduitService);
  private categorieService = inject(CategorieService);
  panier = inject(PanierService);
  private route = inject(ActivatedRoute);

  produits = signal<Produit[]>([]);
  categories = signal<Categorie[]>([]);
  selectedCat = signal<Categorie | null>(null);
  loading = signal(true);
  maxPrix = 200;
  draggingId = signal<number | null>(null);

  // Drop zone state
  dropzoneActive = signal(false);  // cursor hovering the drop zone
  dropSuccess = signal(false);     // briefly true after a successful drop

  // Toast
  toastMsg = signal('');
  toastVisible = signal(false);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  filteredProduits = computed(() =>
    this.produits().filter(p => {
      const catOk = !this.selectedCat() || p.categorie?.id === this.selectedCat()?.id;
      const priceOk = p.prix <= this.maxPrix;
      return catOk && priceOk;
    })
  );

  async ngOnInit() {
    const [produits, categories] = await Promise.all([
      this.produitService.getAll(),
      this.categorieService.getAll(),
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
  getQuantiteInPanier(produitId: number): number {
    return this.panier.items().find(i => i.produit.id === produitId)?.quantite ?? 0;
  }
  // ── Cart ─────────────────────────────────────────────────────────────────────
  addToCart(p: Produit) {
    this.panier.ajouter(p);
    this.showToastMsg(`${p.nom} ajouté au panier !`);
  }

  // ── Native drag ───────────────────────────────────────────────────────────────
  onDragStart(e: DragEvent, p: Produit) {
    e.dataTransfer?.setData('produit', JSON.stringify(p));
    e.dataTransfer!.effectAllowed = 'copy';
    this.draggingId.set(p.id);
  }

  onDragEnd() {
    this.draggingId.set(null);
  }

  // ── Drop zone handlers ────────────────────────────────────────────────────────
  onDropzoneOver(e: DragEvent) {
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'copy';
    this.dropzoneActive.set(true);
  }

  onDropzoneLeave() {
    this.dropzoneActive.set(false);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.dropzoneActive.set(false);
    const raw = e.dataTransfer?.getData('produit');
    if (!raw) return;
    try {
      const produit: Produit = JSON.parse(raw);
      this.panier.ajouter(produit);
      this.dropSuccess.set(true);
      this.showToastMsg(`${produit.nom} ajouté au panier !`);
      setTimeout(() => this.dropSuccess.set(false), 1200);
    } catch {
      // ignore malformed payload
    }
  }

  // ── Toast ─────────────────────────────────────────────────────────────────────
  showToastMsg(msg: string) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastMsg.set(msg);
    this.toastVisible.set(true);
    this.toastTimer = setTimeout(() => this.toastVisible.set(false), 2800);
  }

  // ── Stars ─────────────────────────────────────────────────────────────────────
  getStars(note: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(note));
  }
}