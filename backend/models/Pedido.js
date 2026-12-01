const mongoose = require('mongoose');

const detalleSchema = new mongoose.Schema({
  producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto', required: true },
  codigo: { type: String, required: true },
  nombre: { type: String, required: true },
  cantidad: { type: Number, required: true, min: 1 },
  precioUnitario: { type: Number, required: true, min: 0 },
  subtotal: { type: Number, required: true, min: 0 }
}, { _id: false });

const pedidoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productos: { type: [detalleSchema], validate: v => v.length > 0 },
  total: { type: Number, required: true, min: 0 },
  estado: {
    type: String,
    enum: ['pendiente', 'confirmado', 'enviado', 'entregado', 'cancelado'],
    default: 'pendiente'
  },
  fechaCancelacion: {
    type: Date,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Pedido', pedidoSchema);