import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EstadisticasPA4 {
  totalProductos: number;
  totalClientes: number;
  totalPedidos: number;
  pedidosPendientes: number;
  ventasAcumuladas: number;
  unidadesDisponibles: number;
  valorInventario: number;
}
@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly apiUrl = 'https://novastock-pa4-backend.onrender.com/api/dashboard/estadisticas';
  constructor(private http: HttpClient) {}
  obtenerEstadisticas(): Observable<{ mensaje: string; estadisticas: EstadisticasPA4 }> {
    return this.http.get<{ mensaje: string; estadisticas: EstadisticasPA4 }>(this.apiUrl);
  }
}
