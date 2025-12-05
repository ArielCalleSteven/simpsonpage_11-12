import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router'; // 1. Importamos ActivatedRoute
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { FormUtils } from '../../../../shared/utils/form-utils';
import { AuthService } from '../../../../core/services/firebase/auth';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.css']
})
export class LoginPageComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute); // 2. Inyectamos la ruta activa

  loginForm: FormGroup;
  formUtils = FormUtils;

  private returnUrl: string = '/home'; 

  private loginTrigger = signal<{ email: string; password: string } | null>(null);

  loginResource = rxResource({
    params: () => this.loginTrigger(),
    stream: ({ params }) => {
      if (!params) return of(null);
      return this.authService.login(params.email, params.password);
    }
  });

  loading = this.loginResource.isLoading;
  
  errorMessage = () => {
    const error = this.loginResource.error() as any;
    if (!error) return '';

    const code = error.code || '';
    const errorMessages: { [key: string]: string } = {
      'auth/invalid-email': 'El correo electrónico no es válido',
      'auth/user-disabled': 'El usuario ha sido deshabilitado',
      'auth/user-not-found': 'No existe un usuario con este correo',
      'auth/wrong-password': 'Contraseña incorrecta',
      'auth/invalid-credential': 'Credenciales inválidas',
      'auth/popup-closed-by-user': 'Se cerró la ventana de inicio de sesión'
    };
    return errorMessages[code] || 'Error al iniciar sesión';
  };

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/home';

    effect(() => {
      if (this.loginResource.hasValue() && this.loginResource.value()) {
        console.log(`✅ Login exitoso. Redirigiendo a: ${this.returnUrl}`);
        this.router.navigateByUrl(this.returnUrl);
      }
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const { email, password } = this.loginForm.value;
    this.loginTrigger.set({ email, password });
  }

  loginWithGoogle() {
    this.authService.loginWithGoogle().subscribe({
      next: (user) => {
        console.log(`✅ Google Login exitoso. Redirigiendo a: ${this.returnUrl}`);
        this.router.navigateByUrl(this.returnUrl);
      },
      error: (err) => {
        console.error('❌ Error en Google Login:', err);
      }
    });
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }
}