import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/producto.model';

export interface ProductoAdmin {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  marca: string | null;
  modelo: string | null;
  tipo_pieza: string | null;
  stock: number;
  imagen: string | null;
}

export type ProductoAdminPayload = Omit<ProductoAdmin, 'id'>;

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private apiUrl = 'http://localhost:3000/api/productos';
  private adminUrl = 'http://localhost:3000/api/admin/productos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  getAdminProductos(): Observable<ProductoAdmin[]> {
    return this.http.get<ProductoAdmin[]>(this.adminUrl);
  }

  createProducto(data: ProductoAdminPayload): Observable<ProductoAdmin> {
    return this.http.post<ProductoAdmin>(this.adminUrl, data);
  }

  updateProducto(id: number, data: ProductoAdminPayload): Observable<{ ok: boolean }> {
    return this.http.put<{ ok: boolean }>(`${this.adminUrl}/${id}`, data);
  }

  deleteProducto(id: number): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.adminUrl}/${id}`);
  }

  reducirStock(items: { id: number; quantity: number }[]): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>(`${this.apiUrl}/stock/reducir`, { items });
  }
}
