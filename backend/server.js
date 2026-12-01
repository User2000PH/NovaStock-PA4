require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');

const rutasProductos = require('./routes/productos');
const rutasAuth = require('./routes/auth');
const rutasPedidos = require('./routes/pedidos');
const rutasDashboard = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.error('Faltan MONGODB_URI o JWT_SECRET en backend/.env');
  process.exit(1);
}

app.use(helmet());

app.use(cors({
  origin: [
    'http://localhost:4200',
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:5173',
    'http://localhost:5174',
    'https://novastock-angular-ten.vercel.app',
    'https://pa4-react-panel-two.vercel.app/login',
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10kb' }));

app.get('/', (req, res) => res.json({
  proyecto: 'NovaStock PA4',
  estado: 'Servidor funcionando',
  endpoints: {
    autenticacion: '/api/auth',
    productos: '/api/productos',
    pedidos: '/api/pedidos',
    dashboard: '/api/dashboard/estadisticas'
  }
}));

app.use('/api/auth', rutasAuth);
app.use('/api/productos', rutasProductos);
app.use('/api/pedidos', rutasPedidos);
app.use('/api/dashboard', rutasDashboard);

app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada.', ruta: req.originalUrl }));
app.use((err, req, res, next) => {
  console.error('Error del servidor:', err);
  res.status(500).json({ mensaje: 'Error interno del servidor.' });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB conectado correctamente.');
    app.listen(PORT, () => console.log(`NovaStock PA4 activo en http://localhost:${PORT}`));
  })
  .catch(error => {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  });
