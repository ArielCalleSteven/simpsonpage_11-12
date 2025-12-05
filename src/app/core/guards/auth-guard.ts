import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/firebase/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    console.log('✅ Acceso permitido: Usuario autenticado');
    return true; 
  }

  console.log('⛔ Acceso denegado: Usuario no autenticado');
  
  router.navigate(['/login'], {
    queryParams: { returnUrl: state.url }
  });
  
  return false; 
};