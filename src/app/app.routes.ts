import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Catalogue } from './components/produits/catalogue/catalogue';
import { ProduitDetail } from './components/produits/produit-detail/produit-detail';

export const routes: Routes = [
    {path:'', redirectTo:'catalogue', pathMatch:'full'},
    {path:'login',component:Login},
    {path:'register',component:Register},
    {path:'catalogue',component:Catalogue},
    {path:'produit/:id',component:ProduitDetail}
];
