import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommandeService } from '../../services/commande-service';
import { ProduitService } from '../../services/produit-service';
import { CategorieService } from '../../services/categorie-service';
import { UserService } from '../../services/user-service';
import { Commande, StatutCommande } from '../../models/commande';
import { Produit } from '../../models/produit';
import { Categorie } from '../../models/categorie';
import { Client, Livreur, Preparateur, Utilisateur } from '../../models/utilisateur';
import { Navbar } from '../navbar/navbar';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';


type Tab = | 'commandes' | 'produits' | 'categories' | 'clients' | 'personnel';

@Component({
  selector: 'app-admin',
  imports: [DecimalPipe, DatePipe, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  private commandeService = inject(CommandeService)
  private produitService = inject(ProduitService)
  private categorieService = inject(CategorieService)
  private userService = inject(UserService)
  private authService = inject(AuthService)
  private router = inject(Router)



  commandes = signal<Commande[]>([]);
  produits = signal<Produit[]>([]);
  categories = signal<Categorie[]>([]);
  clients = signal<Client[]>([]);
  livreurs = signal<Livreur[]>([]);
  preparateurs = signal<Preparateur[]>([]);
  personnel = signal<Utilisateur[]>([]);
  activeTab = signal('commandes');


  produitForm: any = { nom: '', prix: 0, stock: 0, description: '', imageUrl: '', categorieId: '' };
  personnelForm: any = { nom: '', email: '', password: '', vehicule: '' };

  chiffreAffaires = computed(() => this.commandes().reduce((s, c) => s + c.montantTotal, 0));
  commandesEnAttente = computed(() => this.commandes().filter(c => c.statutCommande === 'EN_ATTENTE').length);
  produitsFaibleStock = computed(() => this.produits().filter(p => p.stock < 5).length);


  toast = signal('');
  showProduitForm = signal(false);
  showPersonnelForm = signal(false);

  editingProduit = signal<Produit | null>(null);
  editForm: any = {};

  selectedLivreurs: { [key: number]: number } = {};
  selectedPreparateurs: { [key: number]: number } = {};
  newCatNom = '';
  personnelType = 'LIVREUR';


  tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'commandes', label: 'Commandes', icon: 'bi-cart' },
    { key: 'produits', label: 'Produits', icon: 'bi-box-seam' },
    { key: 'categories', label: 'Catégories', icon: 'bi-tags' },
    { key: 'clients', label: 'Clients', icon: 'bi-people' },
    { key: 'personnel', label: 'Personnel', icon: 'bi-person-badge' },
  ];

  async ngOnInit() {
    await this.loadAll();
  }

  showToast(msg: string) {
    this.toast.set(msg);
    setTimeout(() => this.toast.set(''), 2500);
  }

  async loadAll() {
    const [commandes, produits, categories, clients, livreurs, preparateurs] = await Promise.all([
      this.commandeService.getAll(),
      this.produitService.getAll(),
      this.categorieService.getAll(),
      this.userService.getClients(),
      this.userService.getLivreurs(),
      this.userService.getPreparateurs()
    ]);
    this.commandes.set(commandes);
    this.produits.set(produits);
    this.categories.set(categories);
    this.clients.set(clients);
    this.livreurs.set(livreurs);
    this.preparateurs.set(preparateurs);
    this.personnel.set([...livreurs, ...preparateurs]);
  }

  statutClass(s: StatutCommande) { return `badge-statut badge-${s}`; }

  async valider(id: number) {
    await this.commandeService.valider(id);
    await this.loadAll();
    this.showToast('Commande validée');
  }

  async annuler(id: number) {
    await this.commandeService.annuler(id);
    await this.loadAll();
    this.showToast('Commande annulée');
  }

  async assignerLivreur(cmdId: number) {
    const livreurId = this.selectedLivreurs[cmdId];
    if (!livreurId) return;
    await this.commandeService.assignerLivreur(cmdId, livreurId);
    await this.loadAll();
    this.showToast('Livreur assigné');
  }

  async assignerPreparateur(cmdId: number) {
    const preparateurId = this.selectedPreparateurs[cmdId];
    if (!preparateurId) return;
    await this.commandeService.assignerPreparateur(cmdId, preparateurId);
    await this.loadAll();
    this.showToast('Preparateur assigné');
  }

  async addPersonnel() {
    try {
      if (this.personnelType === 'LIVREUR') {
        const payload = {
          nom: this.personnelForm.nom,
          email: this.personnelForm.email,
          password: this.personnelForm.password,
          vehicule: this.personnelForm.vehicule || '',
          disponibilite: true,
          actif: true,
          role: 'LIVREUR' as const
        };
        console.log('Livreur payload:', payload);
        await this.userService.addLivreur(payload);
      } else {
        const payload = {
          nom: this.personnelForm.nom,
          email: this.personnelForm.email,
          password: this.personnelForm.password,
          actif: true,
          role: 'PREPARATEUR' as const
        };
        console.log('Preparateur payload:', payload);
        await this.userService.addPreparateur(payload);
      }
      this.showPersonnelForm.set(false);
      this.personnelForm = { nom: '', email: '', password: '', vehicule: '' };
      await this.loadAll();
      this.showToast('Personnel ajouté');
    } catch (e: any) {
      console.error('Error adding personnel:', e);
      this.showToast(e?.error?.message || 'Erreur lors de l\'ajout');
    }
  }

  async deleteUser(id: number) {

    await this.userService.deleteUtilisateur(id);
    await this.loadAll();
    this.showToast('Utilisateur supprimé');

  }

  async addProduit() {
    const { categorieId, ...rest } = this.produitForm;
    const payload = {
      ...rest,
      prix: +this.produitForm.prix,
      stock: +this.produitForm.stock,
      promotion: 0,
      tauxReduction: 0,
      note: 0,
      nombreAvis: 0,
      categorie: { id: +categorieId }
    };
    await this.produitService.addProduit(payload);
    this.showProduitForm.set(false);
    await this.loadAll();
    this.showToast('Produit ajouté');

  }

  async deleteProduit(id: number) {
    try {
      await this.produitService.deleteProduit(id);
      await this.loadAll();
      this.showToast('Produit supprimé');
    } catch {
      this.showToast('Erreur suppression');
    }
  }

  openEdit(p: Produit) {
    this.editingProduit.set(p);
    this.editForm = {
      nom: p.nom,
      description: p.description || '',
      prix: p.prix,
      stock: p.stock,
      imageUrl: p.imageUrl || '',
      categorieId: p.categorie?.id || '',
      promotion: p.promotion || 0,
      tauxReduction: p.tauxReduction || 0,
      note: p.note || 0,
      nombreAvis: p.nombreAvis || 0
    };
  }

  closeEdit() {
    this.editingProduit.set(null);
    this.editForm = {};
  }

  async saveEdit() {
    const p = this.editingProduit();
    if (!p) return;

    if (!this.editForm.categorieId) {
      this.showToast('Veuillez sélectionner une catégorie');
      return;
    }

    const { categorieId, ...rest } = this.editForm;
    const payload = {
      nom: rest.nom,
      description: rest.description || '',
      imageUrl: rest.imageUrl || '',
      prix: +rest.prix || 0,
      stock: +rest.stock || 0,
      promotion: +rest.promotion || 0,
      tauxReduction: +rest.tauxReduction || 0,
      note: +rest.note || 0,
      nombreAvis: +rest.nombreAvis || 0,
      categorie: { id: +categorieId }
    };

    try {
      await this.produitService.updateProduit(p.id, payload);
      this.closeEdit();
      await this.loadAll();
      this.showToast('Produit modifié avec succès');
    } catch (e: any) {
      this.showToast(e?.error?.message || 'Erreur lors de la modification');
    }
  }

  async addCat() {

    if (!this.newCatNom.trim()) return;
    await this.categorieService.ajouter({ nom: this.newCatNom });
    this.newCatNom = '';
    await this.loadAll();
    this.showToast('Catégorie ajoutée');

  }

  async deleteCat(id: number) {

    try {
      await this.categorieService.supprimer(id);
      await this.loadAll();
      this.showToast('Catégorie supprimée');

    } catch (e: any) {

      this.showToast(
        'Impossible de supprimer cette catégorie'
      );

    }
  }

  async toggleActif(id: number) {
    await this.userService.toggleActif(id);
    await this.loadAll();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);

  }


}
