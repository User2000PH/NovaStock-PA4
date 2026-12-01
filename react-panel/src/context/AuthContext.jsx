'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const AuthContext = createContext(null);
const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargandoAuth, setCargandoAuth] = useState(true);

  useEffect(() => {
    try {
      const t = localStorage.getItem('react_token');
      const u = localStorage.getItem('react_usuario');
      setToken(t);
      setUsuario(u ? JSON.parse(u) : null);
    } catch (e) {
      localStorage.removeItem('react_token');
      localStorage.removeItem('react_usuario');
    } finally { setCargandoAuth(false); }
  }, []);

  async function iniciarSesion(email, password) {
    const r = await fetch(`${API}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.mensaje || 'No se pudo iniciar sesión.');
    localStorage.setItem('react_token', d.token);
    localStorage.setItem('react_usuario', JSON.stringify(d.usuario));
    setToken(d.token); setUsuario(d.usuario);
    return d.usuario;
  }

  async function registrarCliente(nombre, email, password) {
    const r = await fetch(`${API}/auth/registro`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password })
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.mensaje || 'No se pudo registrar.');
    return d;
  }

  function cerrarSesion() {
    localStorage.removeItem('react_token');
    localStorage.removeItem('react_usuario');
    setToken(null); setUsuario(null);
  }
  return <AuthContext.Provider value={{ usuario, token, cargandoAuth, iniciarSesion, registrarCliente, cerrarSesion, estaAutenticado: Boolean(token) }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
