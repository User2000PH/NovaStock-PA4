
import { Component, OnInit } from '@angular/core';
import { PedidoAdmin, PedidoService } from '../../services/pedido.service';

@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.component.html',
  styleUrls: ['./pedidos.component.css']
})
export class PedidosComponent implements OnInit {

  pedidos: PedidoAdmin[] = [];
  cargando = true;
  error = '';
  mensaje = '';

  busqueda = '';
  filtroEstado = 'todos';

  constructor(private pedidoService: PedidoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  get pedidosFiltrados(): PedidoAdmin[] {
    const texto = this.busqueda.toLowerCase().trim();

    return this.pedidos.filter(p => {
      const coincideTexto =
        !texto ||
        p._id.toLowerCase().includes(texto) ||
        (p.cliente?.nombre || '').toLowerCase().includes(texto) ||
        (p.cliente?.email || '').toLowerCase().includes(texto) ||
        p.productos.some(item =>
          item.nombre.toLowerCase().includes(texto)
        ) ||
        p.estado.toLowerCase().includes(texto);

      const coincideEstado =
        this.filtroEstado === 'todos' ||
        p.estado.toLowerCase() === this.filtroEstado;

      return coincideTexto && coincideEstado;
    });
  }

  cargar(): void {
    this.cargando = true;

    this.pedidoService.listar().subscribe({
      next: data => {
        this.pedidos = data;
        this.cargando = false;
      },
      error: err => {
        this.error = err.error?.mensaje || 'No se pudieron cargar los pedidos.';
        this.cargando = false;
      }
    });
  }

  cambiarEstado(pedido: PedidoAdmin, estado: string): void {
    this.error = '';
    this.mensaje = '';

    this.pedidoService.cambiarEstado(pedido._id, estado).subscribe({
      next: r => {
        this.mensaje = r.mensaje;
        this.cargar();
      },
      error: err => {
        this.error = err.error?.mensaje || 'No se pudo actualizar el estado.';
      }
    });
  }
}