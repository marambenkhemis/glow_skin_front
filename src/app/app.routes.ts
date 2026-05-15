import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Catalogue } from './components/catalogue/catalogue';

export const routes: Routes = [
    {path:'login',component:Login},
    {path:'register',component:Register},
    {path:'catalogue',component:Catalogue}
];
