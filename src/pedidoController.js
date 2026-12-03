const prisma = require("../prismaClient");

function parseId(valor) {
  const id = Number.parseInt(valor, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// POST /pedidos
async function crearPedido(req, res) {
  const usuarioId = parseId(req.body?.usuario_id);
  if (usuarioId === null) {
    return res.status(400).json({ error: "El usuario_id es obligatorio y debe ser un entero positivo." });
  }

  const estado = req.body?.estado === undefined ? "pendiente" : String(req.body.estado).trim();
  if (estado === "") {
    return res.status(400).json({ error: "El estado no puede estar vacío." });
  }

  try {
    const usuario = await prisma.usuario.findUnique({ where: { id: usuarioId } });
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado." });
    }

    const pedido = await prisma.pedido.create({
      data: { usuario_id: usuarioId, estado },
    });
    res.status(201).json(pedido);
  } catch (error) {
    console.error("Error al crear pedido:", error);
    res.status(500).json({ error: "No se pudo crear el pedido." });
  }
}

module.exports = {
  crearPedido,
};
