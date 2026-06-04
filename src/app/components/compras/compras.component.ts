import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarritoService, OrderReceipt } from '../../services/carrito.service';
import { PedidosService } from '../../services/pedidos.service';

@Component({
  selector: 'app-compras',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './compras.component.html',
  styleUrl: './compras.component.css',
})
export class ComprasComponent implements OnInit {
  private carritoService = inject(CarritoService);
  private pedidosService = inject(PedidosService);

  compras = signal<OrderReceipt[]>([]);
  loading = signal(true);
  errorMsg = signal<string | null>(null);

  private expandedIds = signal<Set<string>>(new Set());

  readonly pageSize = 3;
  currentPage = signal(1);

  totalPages = computed(() => Math.max(1, Math.ceil(this.compras().length / this.pageSize)));

  paginatedCompras = computed(() => {
    const page = this.currentPage();
    const start = (page - 1) * this.pageSize;
    return this.compras().slice(start, start + this.pageSize);
  });

  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  paginationInfo = computed(() => {
    const total = this.compras().length;
    if (total === 0) return '';
    const page = this.currentPage();
    const start = (page - 1) * this.pageSize + 1;
    const end = Math.min(page * this.pageSize, total);
    return `Mostrando ${start}–${end} de ${total} pedidos`;
  });

  ngOnInit() {
    this.pedidosService.getMisPedidos().subscribe({
      next: (orders) => {
        this.compras.set(orders);
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se pudo cargar tu historial de compras. Intenta de nuevo más tarde.');
        this.loading.set(false);
      },
    });
  }

  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  goToPage(page: number) { this.currentPage.set(page); }

  subtotal(order: OrderReceipt): number {
    return order.subtotal || order.total / 1.16;
  }

  iva(order: OrderReceipt): number {
    return order.iva || order.total - this.subtotal(order);
  }

  descargar(order: OrderReceipt) {
    this.carritoService.descargarReciboXml(order);
  }

  isExpanded(orderId: string): boolean {
    return this.expandedIds().has(orderId);
  }

  toggleDescriptions(orderId: string) {
    this.expandedIds.update(set => {
      const next = new Set(set);
      if (next.has(orderId)) {
        next.delete(orderId);
      } else {
        next.add(orderId);
      }
      return next;
    });
  }
}
