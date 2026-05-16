import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PanierService } from '../../services/panier-service';
import { CommandeService } from '../../services/commande-service';

@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class Panier {
  panier = inject(PanierService);
  private commandeSvc = inject(CommandeService);

  adresse = signal('');
  loading = signal(false);
  confirmation = signal<number | null>(null);
  erreur = signal('');

  // Hard-coded client id — replace with your AuthService value
  readonly CLIENT_ID = 1;

  async passerCommande(): Promise<void> {
    if (this.panier.count() === 0) return;
    this.loading.set(true);
    this.erreur.set('');
    try {
      const commande = await this.commandeSvc.creerCommande({
  clientId: this.CLIENT_ID,
  adresseLivraison: this.adresse(),
  lignes: this.panier.items().map(i => ({
    produitId: i.produit.id,
    quantite: i.quantite
  })),
  modePaiement: ''
});
      this.confirmation.set(commande.id);
      this.panier.vider();
    } catch {
      this.erreur.set('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      this.loading.set(false);
    }
  }
}