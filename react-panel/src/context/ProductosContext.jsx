'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const ProductosContext = createContext(null);
const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  async function cargarProductos() {
    try {
      setCargando(true); setError('');
      const r = await fetch(`${API}/productos`, { cache: 'no-store' });
      const d = await r.json();
      if (!r.ok) throw new Error(d.mensaje || 'No se pudo cargar el catálogo.');
      setProductos(Array.isArray(d) ? d : (d.productos || []));
    } catch (e) { setError(e.message || 'Error de conexión.'); }
    finally { setCargando(false); }
  }
  useEffect(() => { cargarProductos(); }, []);
  return <ProductosContext.Provider value={{ productos, cargando, error, recargarProductos: cargarProductos }}>{children}</ProductosContext.Provider>;
}
export function useProductos() { return useContext(ProductosContext); }
