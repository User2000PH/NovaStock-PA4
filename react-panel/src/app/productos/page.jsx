'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useProductos } from '../../context/ProductosContext';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
export default function ProductosPage() {
  const { usuario, token, cerrarSesion, cargandoAuth } = useAuth();
  const { productos, cargando, error, recargarProductos } = useProductos();
  const router = useRouter();
  const [busqueda,setBusqueda]=useState('');
  const [carrito,setCarrito]=useState([]);
  const [mensaje,setMensaje]=useState('');
  const [errorPedido,setErrorPedido]=useState('');
  const [procesando,setProcesando]=useState(false);

  const filtrados=useMemo(()=>productos.filter(p=>[p.nombre,p.codigo,p.categoria].some(v=>String(v||'').toLowerCase().includes(busqueda.toLowerCase().trim()))),[productos,busqueda]);
  const total=carrito.reduce((s,x)=>s+x.precio*x.cantidad,0);
  function agregar(p){setMensaje('');setErrorPedido('');setCarrito(prev=>{const old=prev.find(x=>x._id===p._id);if(old){if(old.cantidad>=p.stock)return prev;return prev.map(x=>x._id===p._id?{...x,cantidad:x.cantidad+1}:x);}return [...prev,{...p,cantidad:1}];});}
  function cambiar(id,cantidad){setCarrito(prev=>prev.map(x=>x._id===id?{...x,cantidad:Math.max(1,Math.min(x.stock,Number(cantidad)||1))}:x));}
  function salir(){cerrarSesion();router.push('/login');}
  async function comprar(){
    if(usuario?.rol!=='cliente'){setErrorPedido('Para comprar debes ingresar con una cuenta de cliente.');return;}
    setProcesando(true);setErrorPedido('');setMensaje('');
    try{
      const r=await fetch(`${API}/pedidos`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({productos:carrito.map(x=>({producto:x._id,cantidad:x.cantidad}))})});
      const d=await r.json();if(!r.ok)throw new Error(d.mensaje||'No se pudo registrar el pedido.');
      setCarrito([]);setMensaje('¡Pedido registrado! Puedes revisar su estado en Mis pedidos.');await recargarProductos();
    }catch(e){setErrorPedido(e.message);}finally{setProcesando(false);}
  }
  if(cargandoAuth)return <main className="center">Verificando sesión...</main>;
  return <main className="store">
    <header className="topbar"><div><span className="brand-mark small">N</span><strong>NovaStock</strong><small>Tienda tecnológica</small></div><nav>{usuario?.rol==='cliente'&&<Link href="/mis-pedidos">Mis pedidos</Link>}{usuario?<><span>{usuario.nombre} · {usuario.rol}</span><button className="secondary" onClick={salir}>Salir</button></>:<><Link href="/login">Iniciar sesión</Link><Link href="/registro">Crear cuenta</Link></>}</nav></header>
    <section className="hero"><div><span className="eyebrow">TECNOLOGÍA PARA TU DÍA A DÍA</span><h1>Encuentra tu próximo equipo.</h1><p>Explora nuestro catálogo de productos tecnológicos.</p></div><div className="hero-orb">NS</div></section>
    <div className="store-layout"><section><div className="section-head"><div><h2>Catálogo</h2><p>{productos.length} productos disponibles</p></div><input className="search" placeholder="Buscar por nombre, código o categoría..." value={busqueda} onChange={e=>setBusqueda(e.target.value)}/></div>
    {error&&<p className="error">{error}</p>}{cargando?<p>Cargando productos...</p>:<div className="product-grid">{filtrados.map(p=><article className="product-card" key={p._id}><div className="product-art">N<span>TECH</span></div><span className="category">{p.categoria}</span><h3>{p.nombre}</h3><p className="muted">{p.codigo}</p><p className="description">{p.descripcion||'Producto tecnológico de NovaStock.'}</p><div className="product-bottom"><strong>S/ {Number(p.precio).toFixed(2)}</strong><small>Stock: {p.stock}</small></div><button disabled={p.stock<1||usuario?.rol!=='cliente'} onClick={()=>agregar(p)}>{p.stock<1?'Sin stock':usuario?.rol!=='cliente'?'Solo clientes':'Agregar al carrito'}</button></article>)}</div>}
    </section><aside className="cart"><h2>Tu carrito</h2><p className="muted">{carrito.length} tipos de producto</p>{carrito.length===0?<p className="empty">Aún no agregas productos.</p>:carrito.map(x=><div className="cart-line" key={x._id}><div><strong>{x.nombre}</strong><small>S/ {Number(x.precio).toFixed(2)} c/u</small></div><input aria-label="Cantidad" type="number" min="1" max={x.stock} value={x.cantidad} onChange={e=>cambiar(x._id,e.target.value)}/><button className="remove" onClick={()=>setCarrito(prev=>prev.filter(y=>y._id!==x._id))}>×</button></div>)}<div className="total"><span>Total</span><strong>S/ {total.toFixed(2)}</strong></div>{errorPedido&&<p className="error">{errorPedido}</p>}{mensaje&&<p className="success">{mensaje}</p>}<button disabled={!carrito.length||procesando||usuario?.rol!=='cliente'} onClick={comprar}>{procesando?'Procesando...':'Confirmar pedido'}</button>{usuario?.rol!=='cliente'&&<p className="hint">Inicia sesión o regístrate como cliente para realizar compras.</p>}</aside></div>
    <footer>© {new Date().getFullYear()} NovaStock · Proyecto académico PA4</footer>
  </main>;
}
