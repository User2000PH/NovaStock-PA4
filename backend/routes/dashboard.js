const express = require('express');
const Producto = require('../models/Producto');
const User = require('../models/User');
const Pedido = require('../models/Pedido');
const { verificarToken, permitirRoles } = require('../middleware/auth.middleware');
const router = express.Router();

router.get('/estadisticas', verificarToken, permitirRoles('admin'), async (req, res) => {
  try {
    const [totalProductos, totalClientes, totalPedidos, pedidosPendientes, ventas, stock] = await Promise.all([
      Producto.countDocuments(),
      User.countDocuments({ rol: 'cliente' }),
      Pedido.countDocuments(),
      Pedido.countDocuments({ estado: 'pendiente' }),
      Pedido.aggregate([{ $match: { estado: { $ne: 'cancelado' } } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
      Producto.aggregate([{ $group: { _id: null, unidades: { $sum: '$stock' }, valor: { $sum: { $multiply: ['$precio', '$stock'] } } } }])
    ]);
    res.json({
      mensaje: 'Estadísticas obtenidas correctamente.',
      estadisticas: {
        totalProductos, totalClientes, totalPedidos, pedidosPendientes,
        ventasAcumuladas: ventas[0]?.total || 0,
        unidadesDisponibles: stock[0]?.unidades || 0,
        valorInventario: stock[0]?.valor || 0
      }
    });
  } catch (error) {
    console.error('Dashboard:', error);
    res.status(500).json({ mensaje: 'No se pudieron obtener las estadísticas.' });
  }
});
module.exports = router;
