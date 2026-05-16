import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProduitService } from '../../../services/produit-service';
import { PanierService } from '../../../services/panier-service';
import { Produit } from '../../../models/produit';
import { Navbar } from '../../navbar/navbar';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-produit-detail',
  imports: [Navbar,DecimalPipe,RouterLink],
  templateUrl: './produit-detail.html',
  styleUrl: './produit-detail.css',
})
export class ProduitDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private produitService = inject(ProduitService);
  panier = inject(PanierService);

  produit = signal<Produit | null>(null);
  added = signal(false);
  quantite = signal(1);

  async ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.produit.set(await this.produitService.getById(id));
  }

  addToCart() {
    if (!this.produit()) return;
    this.panier.ajouter(this.produit()!, this.quantite());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 2000);
  }

  getStars(note: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(note));
  }

}
