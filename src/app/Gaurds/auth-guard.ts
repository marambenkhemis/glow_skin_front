import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
 
const roleRoutes: Record<string, string> = {
  CLIENT: '/catalogue',
  LIVREUR: '/livreur',
  PREPARATEUR: '/preparateur',
  ADMIN: '/admin',
};
 
export const authGuard = (allowedRoles: string[]): CanActivateFn => {
  return () => {
    const router = inject(Router);
    const user = JSON.parse(localStorage.getItem('user') || 'null');
 
    if (!user) {
      router.navigate(['/login']);
      return false;
    }
 
    if (allowedRoles.includes(user.role)) {
      return true;
    }
    router.navigate([roleRoutes[user.role] || '/login']);
    return false;
  };
};