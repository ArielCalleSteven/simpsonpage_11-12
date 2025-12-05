import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, authState } from '@angular/fire/auth';
import { map, take } from 'rxjs/operators';


export const publicGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  return authState(auth).pipe(
    take(1), 
    map(user => {
      if (user) {
        console.log('⛔ PublicGuard: Usuario detectado. Redirigiendo a home...');
        router.navigate(['/home']);
        return false; 
      }
      
      console.log('✅ PublicGuard: Acceso permitido (Visitante)');
      return true; 
    })
  );
};