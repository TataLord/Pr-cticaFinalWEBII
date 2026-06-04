import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, Location } from '@angular/common';
import { ProductsService } from '../../../services/producto.service';
import { CarritoService } from '../../../services/carrito.service';
import { AuthService } from '../../../services/auth.service';
import { Product } from '../../../models/producto.model';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './producto-detalle.component.html',
  styleUrl: './producto-detalle.component.css',
})
export class ProductoDetalleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private productsService = inject(ProductsService);
  private carritoService = inject(CarritoService);
  private authService = inject(AuthService);

  producto = signal<Product | null>(null);
  loading = signal(true);
  errorMsg = signal<string | null>(null);
  cartMsg = signal('');

  isAdmin = computed(() => this.authService.user()?.rol === 'admin');
  isAuthenticated = this.authService.isAuthenticated;

  readonly fallbackImageUrl =
    'https://commons.wikimedia.org/wiki/Special:FilePath/Engine_oil_filter.JPG';

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id || id < 1) {
      this.router.navigate(['/']);
      return;
    }
    this.productsService.getById(id).subscribe({
      next: (p) => {
        this.producto.set(p);
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se encontró el producto o no está disponible.');
        this.loading.set(false);
      },
    });
  }

  goBack() {
    this.location.back();
  }

  agregar() {
    const p = this.producto();
    if (!p) return;
    if (!this.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { redirect: `/producto/${p.id}` } });
      return;
    }
    this.carritoService.agregar(p);
    this.notify('Producto agregado al carrito.');
  }

  comprarAhora() {
    const p = this.producto();
    if (!p) return;
    if (!this.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { redirect: '/checkout' } });
      return;
    }
    this.carritoService.comprarAhora(p);
    this.router.navigate(['/checkout']);
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.fallbackImageUrl;
  }

  private notify(msg: string) {
    this.cartMsg.set(msg);
    setTimeout(() => { if (this.cartMsg() === msg) this.cartMsg.set(''); }, 2400);
  }
}
