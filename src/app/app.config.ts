import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';

import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),

    provideAnimations(),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-bottom-right',
      preventDuplicates: true,
      progressBar: true
    }),

    provideFirebaseApp(() => initializeApp({
        projectId: "practica-11-12-simpsons",
        appId: "1:378167086626:web:ebf55f3779566c12ba447b",
        storageBucket: "practica-11-12-simpsons.firebasestorage.app",
        apiKey: "AIzaSyCUpk9TEhE1nuPlJD_tVrCo0auO8eG07zo",
        authDomain: "practica-11-12-simpsons.firebaseapp.com",
        messagingSenderId: "378167086626"
    })),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore())
  ]
};