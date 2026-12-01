import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface PedidoAdmin {
  _id: string;
  cliente?: { nombre: string; email: string };
  productos: { nombre: string; cantidad: number; subtotal: number }[];
  total: number;
  estado: string;
  createdAt: string;
}
@Injectable({ providedIn: 'root' })
export class PedidoService {
  private api = 'https://novastock-pa4-backend.onrender.com/api/pedidos';
  constructor(private http: HttpClient) {}
  listar(): Observable<PedidoAdmin[]> { return this.http.get<PedidoAdmin[]>(this.api); }
  cambiarEstado(id: string, estado: string): Observable<{ mensaje: string }> {
    return this.http.patch<{ mensaje: string }>(`${this.api}/${id}/estado`, { estado });
  }
}
