import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { OrderReceipt, CartItem } from './carrito.service';

interface PedidoItemDB {
  producto_id: number;
  cantidad: number;
  precio_unitario: string | number;
  nombre: string | null;
  imagen: string | null;
  descripcion: string | null;
  marca: string | null;
  modelo: string | null;
  tipo_pieza: string | null;
}

interface PedidoDB {
  id: number;
  total: string | number;
  fecha: string;
  items: PedidoItemDB[];
}

export interface CrearPedidoPayload {
  total: number;
  items: Array<{
    producto_id: number;
    cantidad: number;
    precio_unitario: number;
  }>;
}

@Injectable({ providedIn: 'root' })
export class PedidosService {
  private http = inject(HttpClient);
  private api = 'http://localhost:3000/api';

  getMisPedidos(): Observable<OrderReceipt[]> {
    return this.http
      .get<PedidoDB[]>(`${this.api}/pedidos`)
      .pipe(map((pedidos) => pedidos.map((p) => this.mapPedido(p))));
  }

  crearPedido(payload: CrearPedidoPayload): Observable<{ ok: boolean; id: number }> {
    return this.http.post<{ ok: boolean; id: number }>(`${this.api}/pedidos`, payload);
  }

  private mapPedido(p: PedidoDB): OrderReceipt {
    const total = Number(p.total);
    const subtotal = total / 1.16;
    const iva = total - subtotal;
    const items: CartItem[] = p.items.map((item) => ({
      id: item.producto_id,
      name: item.nombre || 'Producto no disponible',
      price: Number(item.precio_unitario),
      imageUrl: item.imagen || '',
      category: [item.marca, item.modelo, item.tipo_pieza].filter(Boolean).join(' · '),
      description: item.descripcion || '',
      inStock: true,
      stock: 0,
      quantity: item.cantidad,
    }));
    return {
      id: `ORD-${p.id}`,
      createdAt: p.fecha,
      total,
      subtotal,
      iva,
      items,
      buyerName: '',
      address: '',
      deliveryMethod: '',
      paymentMethod: '',
    };
  }
}
