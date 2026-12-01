'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
export default function Inicio() {
  const router = useRouter();
  const { estaAutenticado, cargandoAuth } = useAuth();
  useEffect(() => { if (!cargandoAuth) router.replace(estaAutenticado ? '/productos' : '/login'); }, [cargandoAuth, estaAutenticado, router]);
  return <main className="center"><h1>NovaStock</h1><p>Cargando tienda...</p></main>;
}
