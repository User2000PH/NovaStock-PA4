const express = require('express');
const mongoose = require('mongoose');
const Pedido = require('../models/Pedido');
const Producto = require('../models/Producto');
const { verificarToken, permitirRoles } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(verificarToken);

// Crear pedido como cliente.
router.post('/', permitirRoles('cliente'), async (req, res) => {
  const lineas = req.body.productos;

  if (!Array.isArray(lineas) || lineas.length === 0) {
    return res.status(400).json({ mensaje: 'Agrega al menos un producto.' });
  }

  const descontados = [];

  try {
    const detalle = [];
    let total = 0;

    for (const linea of lineas) {
      if (
        !mongoose.isValidObjectId(linea.producto) ||
        !Number.isInteger(Number(linea.cantidad)) ||
        Number(linea.cantidad) < 1
      ) {
        throw new Error('Producto o cantidad no válidos.');
      }

      const p = await Producto.findById(linea.producto);

      if (!p) throw new Error('Uno de los productos ya no existe.');
      if (p.stock < Number(linea.cantidad)) {
        throw new Error(`Stock insuficiente para ${p.nombre}.`);
      }

      p.stock -= Number(linea.cantidad);
      await p.save();

      descontados.push({
        producto: p._id,
        cantidad: Number(linea.cantidad)
      });

      const subtotal = p.precio * Number(linea.cantidad);
      total += subtotal;

      detalle.push({
        producto: p._id,
        codigo: p.codigo,
        nombre: p.nombre,
        cantidad: Number(linea.cantidad),
        precioUnitario: p.precio,
        subtotal
      });
    }

    const pedido = await Pedido.create({
      cliente: req.usuario.id,
      productos: detalle,
      total
    });

    res.status(201).json({
      mensaje: 'Pedido registrado correctamente.',
      pedido
    });

  } catch (error) {
    for (const item of descontados) {
      await Producto.findByIdAndUpdate(
        item.producto,
        { $inc: { stock: item.cantidad } }
      ).catch(() => {});
    }

    res.status(400).json({
      mensaje: error.message || 'No se pudo registrar el pedido.'
    });
  }
});

// Historial del cliente: los cancelados desaparecen después de 24 horas.
router.get('/mis-pedidos', permitirRoles('cliente'), async (req, res) => {
  try {
    const hace24Horas = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const pedidos = await Pedido.find({
      cliente: req.usuario.id,
      $or: [
        { estado: { $ne: 'cancelado' } },
        {
          estado: 'cancelado',
          fechaCancelacion: { $gt: hace24Horas }
        }
      ]
    }).sort({ createdAt: -1 });

    res.json(pedidos);

  } catch (error) {
    res.status(500).json({
      mensaje: 'No se pudo consultar el historial.'
    });
  }
});

// Listado general para administradores y personal autorizado.
router.get('/', permitirRoles('admin', 'editor', 'consulta'), async (req, res) => {
  try {
    const pedidos = await Pedido.find()
      .populate('cliente', 'nombre email')
      .sort({ createdAt: -1 });

    res.json(pedidos);

  } catch (error) {
    res.status(500).json({
      mensaje: 'No se pudieron consultar los pedidos.'
    });
  }
});

// Cambiar estado del pedido.
router.patch('/:id/estado', permitirRoles('admin'), async (req, res) => {
  try {
    const { estado } = req.body;

    const permitidos = [
      'pendiente',
      'confirmado',
      'enviado',
      'entregado',
      'cancelado'
    ];

    if (!permitidos.includes(estado)) {
      return res.status(400).json({ mensaje: 'Estado no válido.' });
    }

    const pedido = await Pedido.findById(req.params.id);

    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado.' });
    }

    if (pedido.estado === 'cancelado' && estado !== 'cancelado') {
      return res.status(400).json({
        mensaje: 'Un pedido cancelado no puede reactivarse.'
      });
    }

    if (estado === 'cancelado' && pedido.estado !== 'cancelado') {
      for (const item of pedido.productos) {
        await Producto.findByIdAndUpdate(
          item.producto,
          { $inc: { stock: item.cantidad } }
        );
      }

      pedido.fechaCancelacion = new Date();
    }

    pedido.estado = estado;
    await pedido.save();

    res.json({
      mensaje: 'Estado actualizado.',
      pedido
    });

  } catch (error) {
    res.status(400).json({
      mensaje: error.message || 'No se pudo actualizar el pedido.'
    });
  }
});

module.exports = router;