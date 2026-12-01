
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export default function MisPedidosPage() {
  const { token, usuario, cargandoAuth } = useAuth();

  const [pedidos, setPedidos] = useState([]);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (cargandoAuth) return;

    if (!token) {
      setCargando(false);
      return;
    }

    fetch(`${API}/pedidos/mis-pedidos`, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      cache: 'no-store'
    })
      .then(async (r) => {
        const d = await r.json();

        if (!r.ok) {
          throw new Error(d.mensaje || 'No se pudo cargar el historial.');
        }

        setPedidos(d.filter(p => p.estado !== 'cancelado'));
      })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));

  }, [token, cargandoAuth]);

  const formatoFecha = (fecha) => {
    return new Date(fecha).toLocaleString('es-PE');
  };

  if (cargandoAuth) {
    return <main className="center">Cargando...</main>;
  }

  return (
    <main className="orders">
      <header className="topbar">
        <div>
          <strong>NovaStock</strong>
          <small>Historial de pedidos</small>
        </div>

        <Link href="/productos">Volver al catálogo</Link>
      </header>

      <h1>Mis pedidos</h1>

      <p className="muted">
        Hola, {usuario?.nombre}. Aquí puedes consultar tus compras.
      </p>

      {error && <p className="error">{error}</p>}

      {cargando ? (
        <p>Cargando pedidos...</p>
      ) : pedidos.length === 0 ? (
        <div className="empty-box">
          <h3>No tienes pedidos para mostrar</h3>
          <p>
            Cuando realices una compra, aparecerá aquí.
          </p>
          <Link href="/productos">Explorar productos</Link>
        </div>
      ) : (
        pedidos.map((p) => (
          <article className="order-card" key={p._id}>
            <div className="order-head">
              <strong>
                Pedido #{p._id.slice(-7).toUpperCase()}
              </strong>

              <span className={`status ${p.estado}`}>
                {p.estado.toUpperCase()}
              </span>
            </div>

            <small>
              Fecha de compra: {formatoFecha(p.createdAt)}
            </small>

            {p.estado === 'cancelado' && p.fechaCancelacion && (
              <p className="cancel-notice">
                Este pedido fue cancelado el{' '}
                {formatoFecha(p.fechaCancelacion)}.
                Se ocultará de tu historial después de 24 horas.
              </p>
            )}

            {p.productos.map((x, i) => (
              <p key={i}>
                {x.nombre} × {x.cantidad}
                <span>
                  S/ {Number(x.subtotal).toFixed(2)}
                </span>
              </p>
            ))}

            <div className="total">
              <b>Total</b>
              <strong>
                S/ {Number(p.total).toFixed(2)}
              </strong>
            </div>
          </article>
        ))
      )}
    </main>
  );
}
