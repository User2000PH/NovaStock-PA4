import './globals.css';
import { AuthProvider } from '../context/AuthContext';
import { ProductosProvider } from '../context/ProductosContext';

export const metadata = {
  title: 'NovaStock | Tienda tecnológica',
  description: 'Catálogo y pedidos de NovaStock'
};

export default function RootLayout({ children }) {
  return <html lang="es"><body><AuthProvider><ProductosProvider>{children}</ProductosProvider></AuthProvider></body></html>;
}
