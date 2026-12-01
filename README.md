# NovaStock PA4 – Sistema de Gestión de Inventario

## 1. Descripción del proyecto

NovaStock PA4 es una aplicación web Full Stack desarrollada para gestionar productos, inventario, usuarios y pedidos de una empresa dedicada a la comercialización de artículos tecnológicos.

El sistema integra dos interfaces web que utilizan un mismo backend y una misma base de datos MongoDB.

## 2. Tecnologías utilizadas

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- Helmet

### Frontend administrativo
- Angular 16
- TypeScript
- HTML
- CSS

### Frontend de clientes
- React
- Next.js
- JavaScript
- CSS

### Despliegue
- GitHub
- Vercel
- Render
- MongoDB Atlas

## 3. Arquitectura del sistema

El proyecto está dividido en tres aplicaciones principales:

1. **Backend:** administra las solicitudes, autenticación, permisos y operaciones de la base de datos.
2. **Angular:** proporciona el panel administrativo para gestionar productos, pedidos e inventario.
3. **Next.js:** proporciona la interfaz para clientes, permitiendo consultar productos, realizar compras y revisar pedidos.

Ambos frontend consumen la misma API REST y comparten la misma base de datos.

## 4. Estructura del proyecto

```text
NovaStock-PA4/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   └── app/
│   ├── angular.json
│   └── package.json
│
├── react-panel/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── context/
│   ├── package.json
│   └── next.config.js
│
├── .gitignore
└── README.md
```

## 5. Funcionalidades principales

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Control de acceso según roles.
- Registro, consulta, actualización y eliminación de productos.
- Gestión de inventario y stock.
- Consulta de productos disponibles.
- Registro de compras.
- Gestión y consulta de pedidos.
- Cancelación de pedidos.
- Devolución de stock al cancelar una compra.
- Panel administrativo con estadísticas.
- Integración entre Angular, Next.js y el backend.

## 6. Roles de usuario

El sistema contempla los siguientes roles:

| Rol | Función |
|---|---|
| Administrador | Acceso a la gestión administrativa y estadísticas. |
| Editor | Gestión de productos según sus permisos. |
| Consulta | Acceso de consulta según sus permisos. |
| Cliente | Consulta de productos y gestión de sus pedidos. |

## 7. API REST

La API utiliza las siguientes rutas principales:

| Ruta | Descripción |
|---|---|
| `/api/auth` | Autenticación y registro. |
| `/api/productos` | Gestión de productos. |
| `/api/pedidos` | Gestión de pedidos. |
| `/api/dashboard/estadisticas` | Estadísticas administrativas. |

El backend utiliza autenticación y autorización para proteger las operaciones correspondientes.

## 8. Instalación y ejecución local

### Requisitos
- Node.js y npm.
- MongoDB Atlas o MongoDB local.
- Git.
- Visual Studio Code.

### Paso 1. Descargar el proyecto

```bash
git clone https://github.com/User2000PH/NovaStock-PA4.git
cd NovaStock-PA4
```

### Paso 2. Configurar el backend

```bash
cd backend
npm install
```

Crear un archivo `.env` tomando como referencia `.env.example`.

Configurar las variables:

```env
PORT=3000
MONGODB_URI=TU_URI_DE_MONGODB
JWT_SECRET=TU_CLAVE_SECRETA
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

No compartir ni subir el archivo `.env` a GitHub.

Iniciar el backend:

```bash
npm run dev
```

Backend local:

`http://localhost:3000`

### Paso 3. Ejecutar Angular

Abrir otra terminal:

```bash
cd frontend
npm install
npm start
```

Angular estará disponible en:

`http://localhost:4200`

### Paso 4. Ejecutar Next.js

Abrir otra terminal:

```bash
cd react-panel
npm install
```

Configurar la variable de entorno local:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

Iniciar Next.js:

```bash
npm run dev -- -p 3001
```

Next.js estará disponible en:

`http://localhost:3001`

## 9. Despliegue en la nube

El proyecto se encuentra publicado en los siguientes servicios:

### Backend – Render

https://novastock-pa4-backend.onrender.com/

### Panel administrativo – Angular

https://novastock-angular-ten.vercel.app/login

### Panel de clientes – Next.js

https://pa4-react-panel-two.vercel.app/login

### Base de datos

MongoDB Atlas.

Los frontend utilizan el backend publicado en Render para compartir la información del sistema.

## 10. Seguridad

Se implementaron mecanismos de seguridad como:

- Contraseñas cifradas mediante bcryptjs.
- Autenticación con JWT.
- Middleware de verificación de tokens.
- Restricción de acceso mediante roles.
- Configuración de CORS.
- Protección mediante Helmet.
- Variables de entorno para información sensible.
- Exclusión de archivos `.env` y `node_modules` del repositorio.

## 11. Pruebas realizadas

Se realizaron pruebas funcionales de:

- Registro e inicio de sesión.
- Validación de roles.
- Consulta y gestión de productos.
- Registro de compras.
- Descuento de stock.
- Cancelación de pedidos.
- Devolución de stock.
- Visualización de pedidos en el panel administrativo.
- Consulta de estadísticas.
- Comunicación entre Angular, Next.js y el backend publicado.

## 12. Autores

**Proyecto:** NovaStock PA4  
**Área:** Desarrollo de aplicaciones web Full Stack  
**Repositorio:** https://github.com/User2000PH/NovaStock-PA4

## 13. Conclusión

NovaStock PA4 integra tecnologías de desarrollo web modernas para ofrecer una solución de gestión de inventario y pedidos. La aplicación permite administrar productos, usuarios y compras mediante dos interfaces conectadas a un backend centralizado y una base de datos compartida.

El proyecto se encuentra desplegado en servicios en la nube y permite acceder a sus interfaces desde Internet.
