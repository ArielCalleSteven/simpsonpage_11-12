import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { publicGuard } from './core/guards/public-guard';

import { EstilosPage } from './features/estilos-page/estilos-page';
// import { SimpsonsPageComponent } from './features/simpsons-page/simpsons-page'; 
import { DaisyuiPageComponent } from './features/daisyui-page/daisyui-page';
import { SimpsonsDetailPage } from './features/simpson-detail-page/simpson-detail-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login-page/login-page').then(m => m.LoginPageComponent),
    canActivate: [publicGuard] 
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/pages/register-page/register-page').then(m => m.RegisterPageComponent), 
    canActivate: [publicGuard] 
  },


  {
    path: 'home',
    component: DaisyuiPageComponent
  },

  {
    path: 'estilos',
    component: EstilosPage,
    canActivate: [authGuard]
  },
  {
    path: 'simpsons',
    loadComponent: () => import('./features/simpsons-page/simpsons-page').then(m => m.SimpsonsPageComponent),
    canActivate: [authGuard]
  },
  {
    path: 'simpsons/:id', 
    component: SimpsonsDetailPage,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'home'
  }
];


