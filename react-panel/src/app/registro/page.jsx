'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
export default function RegistroPage(){
 const {registrarCliente,iniciarSesion}=useAuth();const router=useRouter();
 const [nombre,setNombre]=useState('');const [email,setEmail]=useState('');const [password,setPassword]=useState('');
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setBusy(true);setError('');try{await registrarCliente(nombre,email,password);await iniciarSesion(email,password);router.push('/productos');}catch(x){setError(x.message);}finally{setBusy(false);}}
 return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><div className="brand-mark">N</div><h1>Crear cuenta</h1><p>Regístrate como cliente de NovaStock.</p><label>Nombre completo</label><input value={nombre} onChange={e=>setNombre(e.target.value)} required/><label>Correo electrónico</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/><label>Contraseña (mínimo 8 caracteres)</label><input type="password" minLength="8" value={password} onChange={e=>setPassword(e.target.value)} required/>{error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?'Creando cuenta...':'Registrarme'}</button><p>¿Ya tienes cuenta? <Link href="/login">Inicia sesión</Link></p></form></main>;
}
