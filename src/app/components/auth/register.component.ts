import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AuthService } from '../../services/auth.service';
import { TERMINOS_MD, AVISO_MD, mdToHtml } from '../../utils/legal';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './auth.component.css',
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private sanitizer = inject(DomSanitizer);

  readonly modalContent = signal<'terminos' | 'aviso' | null>(null);
  readonly modalHtml = computed<SafeHtml | null>(() => {
    const type = this.modalContent();
    if (!type) return null;
    const raw = type === 'terminos' ? TERMINOS_MD : AVISO_MD;
    return this.sanitizer.bypassSecurityTrustHtml(mdToHtml(raw));
  });
  readonly modalTitle = computed(() =>
    this.modalContent() === 'terminos' ? 'Términos y Condiciones' : 'Aviso de Privacidad'
  );

  openModal(type: 'terminos' | 'aviso') { this.modalContent.set(type); }
  closeModal() { this.modalContent.set(null); }

  nombre = signal('');
  apellido = signal('');
  correo = signal('');
  telefono = signal('');
  password = signal('');
  passwordConfirm = signal('');
  showPassword = signal(false);
  aceptaTerminos = signal(false);
  loading = signal(false);
  fieldErrors = signal<Record<string, string>>({});
  serverError = signal('');

  private readonly emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

  setNombre(v: string) { this.nombre.set(v); this.clearErr('nombre'); }
  setApellido(v: string) { this.apellido.set(v); this.clearErr('apellido'); }
  setCorreo(v: string) { this.correo.set(v); this.clearErr('correo'); }
  setTelefono(v: string) { this.telefono.set(v); }
  setPassword(v: string) {
    this.password.set(v);
    this.clearErr('password');
    if (v && this.passwordConfirm() === v) this.clearErr('passwordConfirm');
  }
  setPasswordConfirm(v: string) { this.passwordConfirm.set(v); this.clearErr('passwordConfirm'); }
  togglePassword() { this.showPassword.update(v => !v); }
  toggleTerminos() { this.aceptaTerminos.update(v => !v); this.clearErr('terminos'); }

  private clearErr(field: string) {
    this.fieldErrors.update(e => {
      if (!e[field]) return e;
      const n = { ...e };
      delete n[field];
      return n;
    });
  }

  submit(event: Event) {
    event.preventDefault();
    if (this.loading()) return;

    const nombre = this.nombre().trim();
    const apellido = this.apellido().trim();
    const correo = this.correo().trim();
    const telefono = this.telefono().trim();
    const password = this.password();
    const confirm = this.passwordConfirm();

    const errors: Record<string, string> = {};

    if (!nombre) {
      errors['nombre'] = 'Ingresa tu nombre.';
    }
    if (!apellido) {
      errors['apellido'] = 'Ingresa tu apellido.';
    }
    if (!correo) {
      errors['correo'] = 'Ingresa tu correo electrónico.';
    } else if (!this.emailRegex.test(correo)) {
      errors['correo'] = 'Ingresa un correo válido (ej: usuario@ejemplo.com).';
    }
    if (!password) {
      errors['password'] = 'Ingresa una contraseña.';
    } else if (password.length < 6) {
      errors['password'] = 'La contraseña debe tener al menos 6 caracteres.';
    }
    if (!confirm) {
      errors['passwordConfirm'] = 'Confirma tu contraseña.';
    } else if (password && password !== confirm) {
      errors['passwordConfirm'] = 'Las contraseñas no coinciden.';
    }
    if (!this.aceptaTerminos()) {
      errors['terminos'] = 'Debes aceptar los Términos y el Aviso de Privacidad.';
    }

    this.fieldErrors.set(errors);
    if (Object.keys(errors).length > 0) return;

    this.loading.set(true);
    this.serverError.set('');

    this.auth
      .register({ nombre, apellido, correo, telefono: telefono || undefined, password })
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if ('needsVerification' in res && res.needsVerification) {
            this.router.navigate(['/verificar-correo'], { queryParams: { correo: res.correo } });
            return;
          }
          this.router.navigateByUrl('/');
        },
        error: (err) => {
          this.loading.set(false);
          this.serverError.set(err?.error?.error || 'No se pudo crear la cuenta.');
        },
      });
  }
}
