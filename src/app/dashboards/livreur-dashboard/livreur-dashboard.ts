import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { CommandeService } from '../../services/commande-service';
import { Commande, StatutCommande } from '../../models/commande';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-livreur-dashboard',
  imports: [DatePipe],
  templateUrl: './livreur-dashboard.html',
  styleUrl: './livreur-dashboard.css',
})
export class LivreurDashboard implements OnInit {
  private commandeSvc = inject(CommandeService);
 private livreur=inject(AuthService);
 private router=inject(Router)
  readonly LIVREUR_ID = Number(this.livreur.getUser()?.id) ;
 
  commandes = signal<Commande[]>([]);
  loading = signal(true);
  actionLoading = signal<number | null>(null);
  erreur = signal('');
  activeTab = signal<'PRETE' | 'EN_LIVRAISON' | 'LIVREE'>('PRETE');
 
  
  modalCmd = signal<Commande | null>(null);
 
  pretes = computed(() =>
    this.commandes().filter(c => c.statutCommande === 'PRETE')
  );
  enLivraison = computed(() =>
    this.commandes().filter(c => c.statutCommande === 'EN_LIVRAISON')
  );
  livrees = computed(() =>
    this.commandes().filter(c => c.statutCommande === 'LIVREE')
  );
 
  currentList = computed(() => {
    switch (this.activeTab()) {
      case 'PRETE':        return this.pretes();
      case 'EN_LIVRAISON': return this.enLivraison();
      case 'LIVREE':       return this.livrees();
    }
  });
 
  async ngOnInit() {
    await this.charger();
  }
 
  async charger() {
    this.loading.set(true);
    try {
      const [miennes, pretes] = await Promise.all([
        this.commandeSvc.getByLivreur(this.LIVREUR_ID),
        this.commandeSvc.getByStatut('PRETE' as StatutCommande),
      ]);
      const map = new Map<number, Commande>();
      [...miennes, ...pretes].forEach(c => map.set(c.id, c));
      this.commandes.set(Array.from(map.values()));
    } catch {
      this.erreur.set('Impossible de charger les commandes.');
    } finally {
      this.loading.set(false);
    }
  }
 
  async prendreEnLivraison(id: number) {
    this.actionLoading.set(id);
    try {
      await this.commandeSvc.assignerLivreur(id, this.LIVREUR_ID);
      await this.commandeSvc.demarrerLivraison(id);
      await this.charger();
      this.activeTab.set('EN_LIVRAISON');
    } catch {
      this.erreur.set('Erreur lors du démarrage de la livraison.');
    } finally {
      this.actionLoading.set(null);
    }
  }
 
  ouvrirConfirmation(cmd: Commande) {
    this.modalCmd.set(cmd);
  }
 
  fermerModal() {
    this.modalCmd.set(null);
  }
 
  async confirmerLivraison(confirme: boolean) {
    const cmd = this.modalCmd();
    if (!cmd) return;
    this.actionLoading.set(cmd.id);
    this.modalCmd.set(null);
    try {
      await this.commandeSvc.confirmerLivraison(cmd.id, confirme);
      await this.charger();
      this.activeTab.set(confirme ? 'LIVREE' : 'PRETE');
    } catch {
      this.erreur.set('Erreur lors de la confirmation.');
    } finally {
      this.actionLoading.set(null);
    }
  }
 
  setTab(tab: 'PRETE' | 'EN_LIVRAISON' | 'LIVREE') {
    this.activeTab.set(tab);
    this.erreur.set('');
  }
 
  statutLabel(s: string): string {
    const map: Record<string, string> = {
      EN_ATTENTE: 'En attente',
      EN_PREPARATION: 'En préparation',
      PRETE: 'Prête',
      EN_LIVRAISON: 'En livraison',
      LIVREE: 'Livrée',
      ANNULEE: 'Annulée',
    };
    return map[s] ?? s;
  }

  logout(){
    this.livreur.logout();
    this.router.navigate(['/login']);
  }
}
