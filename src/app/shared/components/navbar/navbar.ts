import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ThemeSwitcher } from '../theme-switcher/theme-switcher'; 
// Asegúrate de que la ruta al servicio sea correcta
import { AuthService } from '../../../core/services/firebase/auth';
import { ToastrService } from 'ngx-toastr'; // Importamos Toastr

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, ThemeSwitcher],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastr = inject(ToastrService); 

  currentUser = this.authService.currentUser;
  
  loggingOut = signal(false);

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }


  logout() {
    this.openLogoutModal();
  }

  openLogoutModal() {
    const modal = document.getElementById('logout_modal') as HTMLDialogElement;
    if (modal) {
      modal.showModal();
    }
  }

  confirmLogout() {
    const modal = document.getElementById('logout_modal') as HTMLDialogElement;
    if (modal) {
      modal.close();
    }
    
    this.loggingOut.set(true);
    
    this.authService.logout().subscribe({
      next: () => {
        this.loggingOut.set(false); 
        this.toastr.success('Sesión cerrada correctamente', 'Hasta pronto!'); 
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.loggingOut.set(false); 
        console.error('❌ Error al cerrar sesión:', error);
        this.toastr.error('No se pudo cerrar la sesión', 'Error'); 
      }
    });
  }
}