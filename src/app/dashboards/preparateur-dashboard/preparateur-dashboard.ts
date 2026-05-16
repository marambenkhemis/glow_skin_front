import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { CommandeService } from '../../services/commande-service';
import { Commande, StatutCommande } from '../../models/commande';
import { AuthService } from '../../services/auth-service';
@Component({
  selector: 'app-preparateur-dashboard',
  imports: [DatePipe],
  templateUrl: './preparateur-dashboard.html',
  styleUrl: './preparateur-dashboard.css',
})
export class PreparateurDashboard implements OnInit {
  private commandeSvc = inject(CommandeService);
  private prep=inject(AuthService);
  // Hard-coded — replace with AuthService
  readonly PREP_ID = Number(this.prep.getUser()?.id);
 
  commandes = signal<Commande[]>([]);
  loading = signal(true);
  actionLoading = signal<number | null>(null);
  erreur = signal('');
  activeTab = signal<'EN_ATTENTE' | 'EN_PREPARATION' | 'PRETE'>('EN_ATTENTE');
 
  enAttente = computed(() =>
    this.commandes().filter(c => c.statutCommande === 'EN_ATTENTE')
  );
  enPreparation = computed(() =>
    this.commandes().filter(c => c.statutCommande === 'EN_PREPARATION')
  );
  pretes = computed(() =>
    this.commandes().filter(c => c.statutCommande === 'PRETE')
  );
 
  currentList = computed(() => {
    switch (this.activeTab()) {
      case 'EN_ATTENTE':    return this.enAttente();
      case 'EN_PREPARATION': return this.enPreparation();
      case 'PRETE':         return this.pretes();
    }
  });
 
  async ngOnInit() {
    await this.charger();
  }
 
  async charger() {
    this.loading.set(true);
    try {
      // Load orders assigned to this preparateur + pending ones
      const [miennes, enAttente] = await Promise.all([
        this.commandeSvc.getByPreparateur(this.PREP_ID),
        this.commandeSvc.getByStatut('EN_ATTENTE' as StatutCommande),
      ]);
      // Merge, deduplicate by id
      const map = new Map <number, Commande>();
      [...miennes, ...enAttente].forEach(c => map.set(c.id, c));
      this.commandes.set(Array.from(map.values()));
    } catch {
      this.erreur.set('Impossible de charger les commandes.');
    } finally {
      this.loading.set(false);
    }
  }
 
  async prendreEnCharge(id: number) {
    this.actionLoading.set(id);
    try {
      await this.commandeSvc.assignerPreparateur(id, this.PREP_ID);
      await this.commandeSvc.commencerPreparation(id);
      await this.charger();
      this.activeTab.set('EN_PREPARATION');
    } catch {
      this.erreur.set('Erreur lors de la prise en charge.');
    } finally {
      this.actionLoading.set(null);
    }
  }
 
  async marquerPrete(id: number) {
    this.actionLoading.set(id);
    try {
      await this.commandeSvc.marquerPrete(id);
      await this.charger();
      this.activeTab.set('PRETE');
    } catch {
      this.erreur.set('Erreur lors du marquage.');
    } finally {
      this.actionLoading.set(null);
    }
  }
 
  setTab(tab: 'EN_ATTENTE' | 'EN_PREPARATION' | 'PRETE') {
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
}
