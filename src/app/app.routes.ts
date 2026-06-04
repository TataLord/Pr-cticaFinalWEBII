import { Routes } from '@angular/router';
import { CatalogoComponent } from './components/producto/catalogo/catalogo.component';
import { CarritoComponent } from './components/carrito/carrito.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { ComprasComponent } from './components/compras/compras.component';
import { LoginComponent } from './components/auth/login.component';
import { RegisterComponent } from './components/auth/register.component';
import { VerifyEmailComponent } from './components/auth/verify-email.component';
import { PerfilComponent } from './components/user/perfil.component';
import { ForgotPasswordComponent } from './components/auth/forgot-password.component';
import { TerminosComponent } from './components/terminos/terminos.component';
import { AvisoPrivacidadComponent } from './components/aviso/aviso-privacidad.component';
import { InventarioComponent } from './components/inventario/inventario.component';
import { ProductoDetalleComponent } from './components/producto/detalle/producto-detalle.component';
import { authGuard, guestGuard, adminGuard, homeGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    { path: '', component: CatalogoComponent, canActivate: [homeGuard] },
    { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
    { path: 'register', component: RegisterComponent, canActivate: [guestGuard] },
    { path: 'verificar-correo', component: VerifyEmailComponent, canActivate: [guestGuard] },
    { path: 'carrito', component: CarritoComponent, canActivate: [authGuard] },
    { path: 'checkout', component: CheckoutComponent, canActivate: [authGuard] },
    { path: 'compras', component: ComprasComponent, canActivate: [authGuard] },
    { path: 'perfil', component: PerfilComponent, canActivate: [authGuard] },
    { path: 'recuperar-contrasena', component: ForgotPasswordComponent, canActivate: [guestGuard] },
    { path: 'terminos', component: TerminosComponent },
    { path: 'aviso-privacidad', component: AvisoPrivacidadComponent },
    { path: 'producto/:id', component: ProductoDetalleComponent },
    { path: 'admin/inventario', component: InventarioComponent, canActivate: [adminGuard] },
    { path: '**', redirectTo: '' },
];
