import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PerfilService, Direccion, DireccionPayload } from '../../services/perfil.service';

type Tab = 'datos' | 'direcciones';

const ESTADOS_MX = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche',
  'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima',
  'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo',
  'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca',
  'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa',
  'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán',
  'Zacatecas',
];

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent implements OnInit {
  private authService = inject(AuthService);
  private perfilService = inject(PerfilService);
  private router = inject(Router);

  readonly estadosList = ESTADOS_MX;
  activeTab = signal<Tab>('datos');

  user = this.authService.user;
  userInitial = computed(() => {
    const u = this.user();
    if (!u) return '?';
    return (u.nombre?.charAt(0) ?? u.correo.charAt(0)).toUpperCase();
  });
  memberSince = signal('');

  // Datos personales
  formNombre = '';
  formApellido = '';
  formTelefono = '';
  datosLoading = signal(false);
  datosError = signal('');
  datosSuccess = signal(false);

  // Direcciones
  direcciones = signal<Direccion[]>([]);
  dirLoading = signal(false);
  dirError = signal('');

  // Formulario de dirección
  showAddrForm = signal(false);
  editingAddr = signal<Direccion | null>(null);
  addrSaving = signal(false);
  addrError = signal('');
  addrFieldErrors = signal<Record<string, string>>({});

  addrAlias = 'Casa';
  addrCalle = '';
  addrNumExt = '';
  addrNumInt = '';
  addrColonia = '';
  addrCiudad = '';
  addrEstado = '';
  addrCP = '';
  addrRefs = '';
  addrPrincipal = false;

  // Eliminación de cuenta
  showDeleteConfirm = signal(false);
  deleteConfirmInput = signal('');
  deleteLoading = signal(false);
  deleteError = signal('');

  ngOnInit() {
    this.initDatosForm();
    this.loadDirecciones();
    this.perfilService.getMe().subscribe({
      next: (u) => {
        if (u.creado_en) {
          this.memberSince.set(
            new Date(u.creado_en).toLocaleDateString('es-MX', { year: 'numeric', month: 'long' })
          );
        }
      },
      error: () => {},
    });
  }

  private initDatosForm() {
    const u = this.user();
    if (u) {
      this.formNombre = u.nombre ?? '';
      this.formApellido = u.apellido ?? '';
      this.formTelefono = u.telefono ?? '';
    }
  }

  setTab(tab: Tab) {
    this.activeTab.set(tab);
  }

  saveDatos() {
    if (!this.formNombre.trim() || !this.formApellido.trim()) {
      this.datosError.set('Nombre y apellido son obligatorios.');
      return;
    }
    this.datosLoading.set(true);
    this.datosError.set('');
    this.datosSuccess.set(false);

    this.perfilService.updateMe({
      nombre: this.formNombre.trim(),
      apellido: this.formApellido.trim(),
      telefono: this.formTelefono.trim() || undefined,
    }).subscribe({
      next: (res) => {
        this.datosLoading.set(false);
        this.datosSuccess.set(true);
        this.authService.patchUser(res.user);
        setTimeout(() => this.datosSuccess.set(false), 3500);
      },
      error: (err) => {
        this.datosLoading.set(false);
        this.datosError.set(err?.error?.error ?? 'Error al guardar cambios.');
      },
    });
  }

  loadDirecciones() {
    this.dirLoading.set(true);
    this.dirError.set('');
    this.perfilService.getDirecciones().subscribe({
      next: (dirs) => {
        this.direcciones.set(dirs);
        this.dirLoading.set(false);
      },
      error: () => {
        this.dirError.set('No se pudieron cargar las direcciones.');
        this.dirLoading.set(false);
      },
    });
  }

  openNewAddr() {
    this.editingAddr.set(null);
    this.clearAddrForm();
    this.addrPrincipal = this.direcciones().length === 0;
    this.addrFieldErrors.set({});
    this.showAddrForm.set(true);
  }

  openEditAddr(addr: Direccion) {
    this.editingAddr.set(addr);
    this.addrAlias = addr.alias;
    this.addrCalle = addr.calle;
    this.addrNumExt = addr.numero_ext;
    this.addrNumInt = addr.numero_int ?? '';
    this.addrColonia = addr.colonia;
    this.addrCiudad = addr.ciudad;
    this.addrEstado = addr.estado;
    this.addrCP = addr.codigo_postal;
    this.addrRefs = addr.referencias ?? '';
    this.addrPrincipal = !!addr.es_principal;
    this.addrError.set('');
    this.addrFieldErrors.set({});
    this.showAddrForm.set(true);
  }

  closeAddrForm() {
    this.showAddrForm.set(false);
    this.addrError.set('');
    this.addrFieldErrors.set({});
  }

  private clearAddrForm() {
    this.addrAlias = 'Casa';
    this.addrCalle = '';
    this.addrNumExt = '';
    this.addrNumInt = '';
    this.addrColonia = '';
    this.addrCiudad = '';
    this.addrEstado = '';
    this.addrCP = '';
    this.addrRefs = '';
    this.addrPrincipal = false;
    this.addrError.set('');
  }

  saveAddr() {
    const errors: Record<string, string> = {};
    if (!this.addrCalle.trim()) errors['calle'] = 'La calle es obligatoria.';
    if (!this.addrNumExt.trim()) errors['numExt'] = 'El número exterior es obligatorio.';
    if (!this.addrColonia.trim()) errors['colonia'] = 'La colonia es obligatoria.';
    if (!this.addrCiudad.trim()) errors['ciudad'] = 'El municipio o ciudad es obligatorio.';
    if (!this.addrEstado.trim()) errors['estado'] = 'Selecciona un estado.';
    if (!this.addrCP.trim()) errors['cp'] = 'El código postal es obligatorio.';

    this.addrFieldErrors.set(errors);
    if (Object.keys(errors).length > 0) return;

    const payload: DireccionPayload = {
      alias: this.addrAlias.trim() || 'Casa',
      calle: this.addrCalle.trim(),
      numero_ext: this.addrNumExt.trim(),
      numero_int: this.addrNumInt.trim() || undefined,
      colonia: this.addrColonia.trim(),
      ciudad: this.addrCiudad.trim(),
      estado: this.addrEstado.trim(),
      codigo_postal: this.addrCP.trim(),
      referencias: this.addrRefs.trim() || undefined,
      es_principal: this.addrPrincipal,
    };

    this.addrSaving.set(true);
    this.addrError.set('');

    const editing = this.editingAddr();
    const req$ = editing
      ? this.perfilService.updateDireccion(editing.id, payload)
      : this.perfilService.addDireccion(payload);

    req$.subscribe({
      next: () => {
        this.addrSaving.set(false);
        this.closeAddrForm();
        this.loadDirecciones();
      },
      error: (err) => {
        this.addrSaving.set(false);
        this.addrError.set(err?.error?.error ?? 'Error al guardar la dirección.');
      },
    });
  }

  deleteAddr(id: number) {
    if (!confirm('¿Eliminar esta dirección?')) return;
    this.perfilService.deleteDireccion(id).subscribe({
      next: () => this.loadDirecciones(),
      error: () => alert('No se pudo eliminar la dirección.'),
    });
  }

  setPrincipal(id: number) {
    this.perfilService.setPrincipal(id).subscribe({
      next: () => this.loadDirecciones(),
      error: () => alert('No se pudo establecer como principal.'),
    });
  }

  // ── Eliminación de cuenta ────────────────────────────────────────

  openDeleteConfirm() {
    this.deleteConfirmInput.set('');
    this.deleteError.set('');
    this.showDeleteConfirm.set(true);
  }

  closeDeleteConfirm() {
    this.showDeleteConfirm.set(false);
  }

  confirmDeleteAccount() {
    if (this.deleteConfirmInput() !== 'ELIMINAR') return;
    this.deleteLoading.set(true);
    this.deleteError.set('');

    this.perfilService.deleteAccount().subscribe({
      next: () => {
        this.authService.logout();
        this.router.navigateByUrl('/login');
      },
      error: (err) => {
        this.deleteLoading.set(false);
        this.deleteError.set(err?.error?.error ?? 'No se pudo eliminar la cuenta. Intenta de nuevo.');
      },
    });
  }
}
