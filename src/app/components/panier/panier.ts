import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PanierService } from '../../services/panier-service';
import { CommandeService } from '../../services/commande-service';
import { AuthService } from '../../services/auth-service';
export type ModePaiement = 'CARTE' | 'ESPECES' | 'VIREMENT' | '';
@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class Panier {
  client=inject(AuthService);
  panier = inject(PanierService);
  private commandeSvc = inject(CommandeService);
  showPayment = signal(false);
  modePaiement = signal<ModePaiement>('');
  adresse = signal('');
  loading = signal(false);
  confirmation = signal<number | null>(null);
  erreur = signal('');

  // Hard-coded client id — replace with your AuthService value
  readonly CLIENT_ID = Number(this.client.getUser()?.id);
  ouvrirPaiement(): void {
    if (this.panier.count() === 0 || !this.adresse().trim()) return;
    this.erreur.set('');
    this.showPayment.set(true);
  }
 
  fermerPaiement(): void {
    this.showPayment.set(false);
    this.modePaiement.set('');
  }
  async confirmerPaiement(): Promise<void> {
    if (!this.modePaiement()) return;
    this.loading.set(true);
    this.erreur.set('');
    try {
      const commande = await this.commandeSvc.creerCommande({
        clientId: this.CLIENT_ID,
        adresseLivraison: this.adresse(),
        lignes: this.panier.items().map(i => ({
          produitId: i.produit.id,
          quantite: i.quantite,
        })),
        modePaiement: this.modePaiement(),
      });
      this.confirmation.set(commande.id);
      this.panier.vider();
      this.showPayment.set(false);
    } catch {
      this.erreur.set('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      this.loading.set(false);
    }
  }
}