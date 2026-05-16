import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { ProduitService } from '../../services/produit-service';
import { Router, RouterLink } from '@angular/router';
import { Produit } from '../../models/produit';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { PanierService } from '../../services/panier-service';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule, DecimalPipe, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  auth = inject(AuthService);
  panier = inject(PanierService);
  private produitService = inject(ProduitService);
  private router = inject(Router);

  searchQuery = '';
  searchResults = signal<Produit[]>([]);
  cartDragOver = signal(false);

  async onSearch() {
    if (this.searchQuery.length < 2) { this.searchResults.set([]); return; }
    const results = await this.produitService.search(this.searchQuery);
    this.searchResults.set(results.slice(0, 5));
  }

  goToProduit(id: number) {
    this.searchResults.set([]);
    this.searchQuery = '';
    this.router.navigate(['/produit', id]);
  }

  onCartDragOver(e: DragEvent) {
    e.preventDefault();
    this.cartDragOver.set(true);
  }

  onCartDragLeave() { this.cartDragOver.set(false); }

  onCartDrop(e: DragEvent) {
    e.preventDefault();
    this.cartDragOver.set(false);
    const data = e.dataTransfer?.getData('produit');
     if (data) this.panier.ajouter(JSON.parse(data));
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  getDashboardRoute(): string {
    const map: any = {
      ADMIN: '/admin', PREPARATEUR: '/preparateur', LIVREUR: '/livreur', CLIENT: '/catalogue'
    };
    return map[this.auth.getUser()?.role || ''] || '/catalogue';
  }

  dropdownOpen = signal(false);

  toggleDropdown() {
    this.dropdownOpen.update(v => !v);
  }

}
