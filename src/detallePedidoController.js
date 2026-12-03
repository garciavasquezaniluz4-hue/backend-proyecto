const prisma = require("../prismaClient");

function parseId(valor) {
  const id = Number.parseInt(valor, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// POST /detalle-pedido
async function crearDetallePedido(req, res) {
  const pedidoId = parseId(req.body?.pedido_id);
  const productoId = parseId(req.body?.producto_id);

  if (pedidoId === null) {
    return res.status(400).json({ error: "El pedido_id es obligatorio y debe ser un entero positivo." });
  }
  if (productoId === null) {
    return res.status(400).json({ error: "El producto_id es obligatorio y debe ser un entero positivo." });
  }

  const cantidad = req.body?.cantidad === undefined ? 1 : Number(req.body.cantidad);
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    return res.status(400).json({ error: "La cantidad debe ser un entero mayor o igual a 1." });
  }

  try {
    const [pedido, producto] = await Promise.all([
      prisma.pedido.findUnique({ where: { id: pedidoId } }),
      prisma.producto.findUnique({ where: { id: productoId } }),
    ]);

    if (!pedido) {
      return res.status(404).json({ error: "Pedido no encontrado." });
    }
    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado." });
    }

    let precioUnitario = producto.precio;
    if (req.body?.precio_unitario !== undefined) {
      precioUnitario = Number(req.body.precio_unitario);
      if (!Number.isFinite(precioUnitario) || precioUnitario < 0) {
        return res.status(400).json({ error: "El precio_unitario debe ser un número mayor o igual a 0." });
      }
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const detalle = await tx.detallePedido.create({
        data: { pedido_id: pedidoId, producto_id: productoId, cantidad, precio_unitario: precioUnitario },
      });

      const actualizado = await tx.pedido.update({
        where: { id: pedidoId },
        data: { total: { increment: precioUnitario * cantidad } },
      });

      return { detalle, total: actualizado.total };
    });

    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error al crear detalle de pedido:", error);
    res.status(500).json({ error: "No se pudo crear el detalle del pedido." });
  }
}

module.exports = {
  crearDetallePedido,
};
