import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

type Step = 'email' | 'pin' | 'password' | 'done';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './auth.component.css',
})
export class ForgotPasswordComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  step = signal<Step>('email');
  loading = signal(false);
  error = signal('');

  // Step 1
  correo = '';

  // Step 2
  pin = '';

  // Step 3
  newPassword = '';
  confirmPassword = '';
  showNewPwd = signal(false);
  showConfirmPwd = signal(false);

  toggleNewPwd() { this.showNewPwd.update(v => !v); }
  toggleConfirmPwd() { this.showConfirmPwd.update(v => !v); }

  sendCode() {
    const c = this.correo.trim();
    if (!c) { this.error.set('Ingresa tu correo electrónico.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)) { this.error.set('Ingresa un correo válido.'); return; }

    this.loading.set(true);
    this.error.set('');

    this.auth.forgotPassword(c).subscribe({
      next: () => {
        this.loading.set(false);
        this.step.set('pin');
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error ?? 'No se pudo enviar el código. Intenta de nuevo.');
      },
    });
  }

  verifyPin() {
    const p = this.pin.trim();
    if (!p || p.length !== 6 || !/^\d{6}$/.test(p)) {
      this.error.set('Ingresa el código de 6 dígitos que recibiste por correo.');
      return;
    }
    this.error.set('');
    this.step.set('password');
  }

  resetPassword() {
    const pwd = this.newPassword;
    if (!pwd || pwd.length < 6) {
      this.error.set('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (pwd !== this.confirmPassword) {
      this.error.set('Las contraseñas no coinciden.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.auth.resetPassword(this.correo.trim(), this.pin.trim(), pwd).subscribe({
      next: () => {
        this.loading.set(false);
        this.step.set('done');
      },
      error: (err) => {
        this.loading.set(false);
        const msg = err?.error?.error ?? 'No se pudo restablecer la contraseña.';
        const code = err?.error?.code;
        this.error.set(msg);
        if (code === 'CODE_EXPIRED' || msg.toLowerCase().includes('expirado') || msg.toLowerCase().includes('incorrecto')) {
          this.step.set('pin');
        }
      },
    });
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}
