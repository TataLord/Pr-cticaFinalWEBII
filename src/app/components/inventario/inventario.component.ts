import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { ProductsService, ProductoAdmin, ProductoAdminPayload } from '../../services/producto.service';
import { CatalogSearchService } from '../../services/catalog-search.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './inventario.component.html',
  styleUrl: './inventario.component.css',
})
export class InventarioComponent implements OnInit {
  private productoService = inject(ProductsService);
  private catalogSearchService = inject(CatalogSearchService);
  private router = inject(Router);

  productos = signal<ProductoAdmin[]>([]);
  loading = signal(true);
  error = signal('');
  formMode = signal<'add' | 'edit' | null>(null);
  editingId = signal<number | null>(null);
  deleteConfirmId = signal<number | null>(null);
  saving = signal(false);
  formError = signal('');

  nombre = signal('');
  descripcion = signal('');
  precio = signal('');
  marca = signal('');
  modelo = signal('');
  tipo_pieza = signal('');
  stock = signal('');
  imagen = signal('');

  query = this.catalogSearchService.query;

  totalProductos = computed(() => this.productos().length);
  enStock = computed(() => this.productos().filter(p => p.stock > 0).length);
  sinStock = computed(() => this.productos().filter(p => p.stock === 0).length);

  filteredProductos = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.productos();
    return this.productos().filter(p => {
      const haystack = `${p.nombre} ${p.marca ?? ''} ${p.modelo ?? ''} ${p.tipo_pieza ?? ''} ${p.descripcion ?? ''}`.toLowerCase();
      return haystack.includes(q);
    });
  });

  readonly pageSize = 9;
  currentPage = signal(1);

  totalPages = computed(() => Math.max(1, Math.ceil(this.filteredProductos().length / this.pageSize)));

  paginatedProductos = computed(() => {
    const page = this.currentPage();
    const start = (page - 1) * this.pageSize;
    return this.filteredProductos().slice(start, start + this.pageSize);
  });

  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  paginationInfo = computed(() => {
    const total = this.filteredProductos().length;
    if (total === 0) return '';
    const page = this.currentPage();
    const start = (page - 1) * this.pageSize + 1;
    const end = Math.min(page * this.pageSize, total);
    return `Mostrando ${start}–${end} de ${total} productos`;
  });

  constructor() {
    effect(() => {
      this.filteredProductos();
      this.currentPage.set(1);
    });
  }

  ngOnInit(): void {
    this.loadProductos();
  }

  loadProductos(): void {
    this.loading.set(true);
    this.productoService.getAdminProductos().subscribe({
      next: (list) => { this.productos.set(list); this.loading.set(false); },
      error: () => { this.error.set('No se pudieron cargar los productos.'); this.loading.set(false); },
    });
  }

  openAdd(): void {
    this.clearForm();
    this.editingId.set(null);
    this.formMode.set('add');
    this.formError.set('');
  }

  openEdit(p: ProductoAdmin): void {
    this.nombre.set(p.nombre);
    this.descripcion.set(p.descripcion ?? '');
    this.precio.set(String(p.precio));
    this.marca.set(p.marca ?? '');
    this.modelo.set(p.modelo ?? '');
    this.tipo_pieza.set(p.tipo_pieza ?? '');
    this.stock.set(String(p.stock));
    this.imagen.set(p.imagen ?? '');
    this.editingId.set(p.id);
    this.formMode.set('edit');
    this.formError.set('');
  }

  closeForm(): void {
    this.formMode.set(null);
    this.editingId.set(null);
  }

  submit(): void {
    const nombre = this.nombre().trim();
    if (!nombre) { this.formError.set('El nombre del producto es requerido.'); return; }
    const precio = Number(this.precio());
    if (isNaN(precio) || precio < 0) { this.formError.set('El precio es inválido.'); return; }
    const stock = parseInt(this.stock(), 10);
    if (isNaN(stock) || stock < 0) { this.formError.set('El stock es inválido.'); return; }

    const data: ProductoAdminPayload = {
      nombre,
      descripcion: this.descripcion().trim() || null,
      precio,
      marca: this.marca().trim() || null,
      modelo: this.modelo().trim() || null,
      tipo_pieza: this.tipo_pieza().trim() || null,
      stock,
      imagen: this.imagen().trim() || null,
    };

    this.saving.set(true);
    this.formError.set('');

    if (this.formMode() === 'edit') {
      const id = this.editingId()!;
      this.productoService.updateProducto(id, data).subscribe({
        next: () => {
          this.productos.update(list => list.map(p => p.id === id ? { ...p, ...data } : p));
          this.saving.set(false);
          this.closeForm();
        },
        error: () => { this.formError.set('Error al actualizar el producto.'); this.saving.set(false); },
      });
    } else {
      this.productoService.createProducto(data).subscribe({
        next: (nuevo) => {
          this.productos.update(list => [...list, nuevo]);
          this.saving.set(false);
          this.closeForm();
        },
        error: () => { this.formError.set('Error al crear el producto.'); this.saving.set(false); },
      });
    }
  }

  confirmDelete(id: number): void { this.deleteConfirmId.set(id); }
  cancelDelete(): void { this.deleteConfirmId.set(null); }

  deleteProduct(): void {
    const id = this.deleteConfirmId();
    if (!id) return;
    this.productoService.deleteProducto(id).subscribe({
      next: () => {
        this.productos.update(list => list.filter(p => p.id !== id));
        this.deleteConfirmId.set(null);
      },
      error: () => { this.deleteConfirmId.set(null); },
    });
  }

  navigateToDetalle(id: number) {
    this.router.navigate(['/producto', id]);
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1);
  }

  prevPage() {
    if (this.currentPage() > 1) this.currentPage.update(p => p - 1);
  }

  goToPage(page: number) {
    this.currentPage.set(page);
  }

  private clearForm(): void {
    this.nombre.set('');
    this.descripcion.set('');
    this.precio.set('');
    this.marca.set('');
    this.modelo.set('');
    this.tipo_pieza.set('');
    this.stock.set('');
    this.imagen.set('');
  }

  setNombre(v: string) { this.nombre.set(v); }
  setDescripcion(v: string) { this.descripcion.set(v); }
  setPrecio(v: string) { this.precio.set(v); }
  setMarca(v: string) { this.marca.set(v); }
  setModelo(v: string) { this.modelo.set(v); }
  setTipoPieza(v: string) { this.tipo_pieza.set(v); }
  setStock(v: string) { this.stock.set(v); }
  setImagen(v: string) { this.imagen.set(v); }
}
