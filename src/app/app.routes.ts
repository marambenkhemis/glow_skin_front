import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Catalogue } from './components/produits/catalogue/catalogue';
import { ProduitDetail } from './components/produits/produit-detail/produit-detail';
import { Panier } from './components/panier/panier';
import { PreparateurDashboard } from './dashboards/preparateur-dashboard/preparateur-dashboard';
import { LivreurDashboard } from './dashboards/livreur-dashboard/livreur-dashboard';
import { Admin } from './components/admin/admin';

export const routes: Routes = [
    {path:'', redirectTo:'catalogue', pathMatch:'full'},
    {path:'login',component:Login},
    {path:'register',component:Register},
    {path:'catalogue',component:Catalogue},
    {path:'produit/:id',component:ProduitDetail},
    { path: 'panier', component: Panier },
    {path:'preparateur',component:PreparateurDashboard},
    {path:'livreur',component:LivreurDashboard},
    {path:'admin',component:Admin}
];
