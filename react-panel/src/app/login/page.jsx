'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
export default function LoginPage() {
  const { iniciarSesion } = useAuth(); const router = useRouter();
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  async function submit(e){e.preventDefault();setBusy(true);setError('');try{await iniciarSesion(email,password);router.push('/productos');}catch(x){setError(x.message);}finally{setBusy(false);}}
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><div className="brand-mark">N</div><h1>NovaStock</h1><p>Ingresa para comprar productos tecnológicos.</p><label>Correo electrónico</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/><label>Contraseña</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>{error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?'Ingresando...':'Iniciar sesión'}</button><p>¿No tienes cuenta? <Link href="/registro">Regístrate aquí</Link></p></form></main>;
}
