# NovaStock PA4 – Sistema de Gestión de Inventario y Pedidos

## 1. Descripción del proyecto

NovaStock PA4 es una aplicación web Full Stack desarrollada para administrar productos, inventario, usuarios y pedidos de una empresa o emprendimiento.

El sistema permite gestionar el inventario, realizar compras, consultar pedidos y controlar el acceso mediante autenticación y roles de usuario.

El proyecto integra dos interfaces independientes que utilizan un mismo backend y una misma base de datos.

## 2. Tecnologías utilizadas

### Frontend
- Angular 16.
- TypeScript.
- HTML y CSS.
- React con Next.js.
- JavaScript.

### Backend
- Node.js.
- Express.js.
- API REST.
- JSON Web Token (JWT).
- bcryptjs.
- Helmet y CORS.

### Base de datos
- MongoDB Atlas.
- Mongoose.

### Despliegue
- Vercel para las interfaces.
- Render para el backend.
- GitHub para el control de versiones.

## 3. Enlaces del proyecto

| Componente | Enlace |
|---|---|
| Repositorio GitHub | https://github.com/User2000PH/NovaStock-PA4 |
| Panel administrativo Angular | https://novastock-angular-ten.vercel.app/login |
| Panel de clientes Next.js | https://pa4-react-panel-two.vercel.app/login |
| Backend API | https://novastock-pa4-backend.onrender.com/ |

## 4. Arquitectura del sistema

NovaStock utiliza una arquitectura Full Stack:

1. Angular 16 proporciona el panel administrativo.
2. React con Next.js proporciona la interfaz para clientes.
3. Node.js y Express gestionan las solicitudes mediante una API REST.
4. MongoDB Atlas almacena usuarios, productos y pedidos.
5. JWT permite autenticar las sesiones y controlar el acceso.

Ambas interfaces se conectan al mismo backend y trabajan con la misma base de datos.

## 5. Funcionalidades principales

### Gestión de usuarios
- Registro de clientes.
- Inicio de sesión.
- Autenticación mediante JWT.
- Control de acceso según el rol.

### Gestión de productos
- Registro de productos.
- Consulta de productos.
- Búsqueda de productos.
- Actualización de información.
- Eliminación de productos.
- Control de existencias.

### Gestión de pedidos
- Registro de compras.
- Consulta de pedidos.
- Visualización de pedidos desde el panel administrativo.
- Cancelación de pedidos.
- Devolución del stock cuando se cancela una compra.

### Panel administrativo
- Visualización de estadísticas.
- Gestión de productos.
- Consulta de pedidos.
- Control de usuarios según sus permisos.

### Panel de clientes
- Registro e inicio de sesión.
- Consulta del catálogo.
- Realización de compras.
- Consulta de pedidos propios.

## 6. Roles y permisos

El sistema utiliza los siguientes roles:

| Rol | Permisos principales |
|---|---|
| Administrador | Acceso administrativo y gestión completa. |
| Editor | Gestión de productos y operaciones permitidas. |
| Consulta | Acceso de consulta sin permisos de modificación. |
| Cliente | Consulta del catálogo y gestión de sus compras. |

## 7. Cuentas de prueba

Las siguientes cuentas fueron creadas para realizar pruebas del sistema.

**Administrador**

- Correo: `admin@novastock.com`
- Contraseña: `NovaAdmin2026!`
- Rol: `admin`

**Editor**

- Correo: `editor@novastock.com`
- Contraseña: `EditorNova2026!`
- Rol: `editor`

**Usuario de consulta**

- Correo: `consulta@novastock.com`
- Contraseña: `ConsultaNova2026!`
- Rol: `consulta`

**Cliente**

- Correo: `clienteprueba@gmail.com`
- Contraseña: `ClienteNova2026!`
- Rol: `cliente`

Estas cuentas son exclusivamente para demostración y pruebas académicas. No deben utilizarse como credenciales personales ni para información real.

## 8. Endpoints principales de la API

| Ruta | Método | Función |
|---|---|---|
| `/api/auth/registro` | POST | Registrar usuarios. |
| `/api/auth/login` | POST | Iniciar sesión. |
| `/api/auth/perfil` | GET | Consultar el perfil autenticado. |
| `/api/productos` | GET | Consultar productos. |
| `/api/productos` | POST | Registrar productos. |
| `/api/pedidos` | GET | Consultar pedidos. |
| `/api/dashboard/estadisticas` | GET | Consultar estadísticas administrativas. |

Las rutas protegidas requieren autenticación y, según la operación, permisos correspondientes al rol del usuario.

## 9. Configuración para ejecutar localmente

### Requisitos
- Node.js.
- npm.
- MongoDB Atlas o MongoDB local.
- Angular CLI 16.
- Git.

### Backend

Ingresar a la carpeta `backend`:

```bash
cd backend
npm install
```

Crear un archivo `.env` con la configuración correspondiente:

```env
PORT=3000
MONGODB_URI=TU_URI_DE_MONGODB
JWT_SECRET=TU_CLAVE_SECRETA
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

Iniciar el servidor:

```bash
npm run dev
```

### Angular

Ingresar a la carpeta `frontend`:

```bash
cd frontend
npm install
ng serve
```

Abrir:

http://localhost:4200

### React con Next.js

Ingresar a la carpeta `react-panel`:

```bash
cd react-panel
npm install
```

Configurar la variable de entorno de la API según el entorno de ejecución:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

Iniciar:

```bash
npm run dev
```

Abrir:

http://localhost:3001

## 10. Variables de entorno y seguridad

El proyecto utiliza variables de entorno para proteger la configuración del backend.

- `MONGODB_URI`: conexión a MongoDB.
- `JWT_SECRET`: clave privada para firmar los tokens.
- `JWT_EXPIRES_IN`: tiempo de expiración del token.
- `PORT`: puerto del servidor.
- `NODE_ENV`: entorno de ejecución.

El archivo `.env` no debe subirse al repositorio. Se proporciona `.env.example` como referencia de configuración.

## 11. Pruebas realizadas

Durante las pruebas funcionales se verificaron los siguientes procesos:

- Registro e inicio de sesión de usuarios.
- Acceso según los roles asignados.
- Consulta de productos.
- Registro de compras.
- Disminución del stock después de una compra.
- Visualización de pedidos en el panel administrativo.
- Cancelación de pedidos.
- Restauración del stock después de cancelar una compra.
- Consulta de estadísticas administrativas.
- Comunicación entre Angular, Next.js, el backend y MongoDB.

## 12. Estructura general del proyecto

```text
NovaStock-PA4/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── angular.json
│   └── package.json
│
├── react-panel/
│   ├── src/
│   ├── app/
│   ├── components/
│   └── package.json
│
├── .gitignore
├── .env.example
├── CHANGELOG
└── README.md
```

## 13. Despliegue

El proyecto se encuentra desplegado utilizando los siguientes servicios:

- Render: servidor backend y API REST.
- Vercel: panel administrativo Angular.
- Vercel: panel de clientes Next.js.
- MongoDB Atlas: almacenamiento de información.

## 14. Conclusión

NovaStock PA4 integra herramientas de desarrollo web Full Stack para construir un sistema de gestión de inventario y pedidos.

La aplicación permite administrar productos, usuarios y compras, implementar autenticación y permisos por roles, y conectar dos interfaces independientes a un mismo backend y base de datos.

El proyecto demuestra la integración de tecnologías frontend, backend y almacenamiento de datos en una aplicación web desplegada en la nube.
