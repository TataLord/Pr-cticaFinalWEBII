import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthUser } from './auth.service';

export interface Direccion {
  id: number;
  usuario_id: number;
  alias: string;
  calle: string;
  numero_ext: string;
  numero_int?: string | null;
  colonia: string;
  ciudad: string;
  estado: string;
  codigo_postal: string;
  referencias?: string | null;
  es_principal: number | boolean;
  creado_en?: string;
}

export interface DireccionPayload {
  alias?: string;
  calle: string;
  numero_ext: string;
  numero_int?: string;
  colonia: string;
  ciudad: string;
  estado: string;
  codigo_postal: string;
  referencias?: string;
  es_principal?: boolean;
}

export interface UpdatePerfilPayload {
  nombre: string;
  apellido: string;
  telefono?: string;
}

@Injectable({ providedIn: 'root' })
export class PerfilService {
  private http = inject(HttpClient);
  private api = 'http://localhost:3000/api/perfil';

  getMe(): Observable<AuthUser & { creado_en?: string }> {
    return this.http.get<AuthUser & { creado_en?: string }>(this.api);
  }

  updateMe(payload: UpdatePerfilPayload): Observable<{ ok: boolean; user: AuthUser }> {
    return this.http.put<{ ok: boolean; user: AuthUser }>(this.api, payload);
  }

  getDirecciones(): Observable<Direccion[]> {
    return this.http.get<Direccion[]>(`${this.api}/direcciones`);
  }

  addDireccion(payload: DireccionPayload): Observable<Direccion> {
    return this.http.post<Direccion>(`${this.api}/direcciones`, payload);
  }

  updateDireccion(id: number, payload: DireccionPayload): Observable<Direccion> {
    return this.http.put<Direccion>(`${this.api}/direcciones/${id}`, payload);
  }

  deleteDireccion(id: number): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.api}/direcciones/${id}`);
  }

  setPrincipal(id: number): Observable<{ ok: boolean }> {
    return this.http.patch<{ ok: boolean }>(`${this.api}/direcciones/${id}/principal`, {});
  }

  deleteAccount(): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.api}/cuenta`);
  }
}
