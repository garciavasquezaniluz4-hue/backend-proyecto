const prisma = require("../prismaClient");

// Convierte y valida un id numérico.
function parseId(valor) {
  const id = Number.parseInt(valor, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// POST /carrito
async function agregarAlCarrito(req, res) {
  const productoId = parseId(req.body?.producto_id);
  if (productoId === null) {
    return res.status(400).json({ error: "El producto_id es obligatorio y debe ser un entero positivo." });
  }

  const cantidad = req.body?.cantidad === undefined ? 1 : Number(req.body.cantidad);
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    return res.status(400).json({ error: "La cantidad debe ser un entero mayor o igual a 1." });
  }

  try {
    const producto = await prisma.producto.findUnique({ where: { id: productoId } });
    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado." });
    }

    const item = await prisma.carrito.create({
      data: { producto_id: productoId, cantidad },
    });
    res.status(201).json(item);
  } catch (error) {
    console.error("Error al agregar al carrito:", error);
    res.status(500).json({ error: "No se pudo agregar el producto al carrito." });
  }
}

module.exports = {
  agregarAlCarrito,
};
