import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';
import { DashboardService, EstadisticasPA4 } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  productos: Producto[] = [];
  error = '';
  estadisticas: EstadisticasPA4 | null = null;
  errorEstadisticas = '';

  constructor(
    private productoService: ProductoService,
    private dashboardService: DashboardService
  ) {}

  ngOnInit(): void {
    this.productoService.listar().subscribe({
      next: datos => this.productos = datos,
      error: () => this.error = 'No se pudo cargar el inventario.'
    });
    this.dashboardService.obtenerEstadisticas().subscribe({
      next: respuesta => this.estadisticas = respuesta.estadisticas,
      error: (err) => {
  console.log('ERROR DEL DASHBOARD:', err);
  this.errorEstadisticas = err.error?.mensaje || 'Error al cargar estadísticas. Revisa la consola.';
}
    });
  }

  get unidades(): number {
    return this.productos.reduce((total, p) => total + p.stock, 0);
  }
  get valorInventario(): number {
    return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
  }
  get stockBajo(): Producto[] {
    return this.productos.filter(p => p.stock <= 5);
  }
}
