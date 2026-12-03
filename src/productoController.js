const prisma = require("../prismaClient");

// Convierte y valida un id de la URL.
function parseId(valor) {
  const id = Number.parseInt(valor, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Valida el cuerpo de un producto. Si es parcial, solo valida los campos enviados.
function validarProducto(body, parcial = false) {
  const datos = {};

  if (!parcial || body.nombre !== undefined) {
    if (typeof body.nombre !== "string" || body.nombre.trim() === "") {
      return { error: "El nombre es obligatorio y debe ser texto." };
    }
    datos.nombre = body.nombre.trim();
  }

  if (!parcial || body.precio !== undefined) {
    const precio = Number(body.precio);
    if (!Number.isFinite(precio) || precio < 0) {
      return { error: "El precio es obligatorio y debe ser un número mayor o igual a 0." };
    }
    datos.precio = precio;
  }

  return { datos };
}

// GET /productos
async function listarProductos(req, res) {
  try {
    const productos = await prisma.producto.findMany({ orderBy: { id: "asc" } });
    res.json(productos);
  } catch (error) {
    console.error("Error al listar productos:", error);
    res.status(500).json({ error: "No se pudieron obtener los productos." });
  }
}

// GET /productos/:id
async function obtenerProducto(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "ID de producto inválido." });
  }

  try {
    const producto = await prisma.producto.findUnique({ where: { id } });
    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado." });
    }
    res.json(producto);
  } catch (error) {
    console.error("Error al obtener producto:", error);
    res.status(500).json({ error: "No se pudo obtener el producto." });
  }
}

// POST /productos
async function crearProducto(req, res) {
  const { error, datos } = validarProducto(req.body ?? {});
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const producto = await prisma.producto.create({ data: datos });
    res.status(201).json(producto);
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ error: "No se pudo crear el producto." });
  }
}

// PUT /productos/:id
async function actualizarProducto(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "ID de producto inválido." });
  }

  const { error, datos } = validarProducto(req.body ?? {}, true);
  if (error) {
    return res.status(400).json({ error });
  }
  if (Object.keys(datos).length === 0) {
    return res.status(400).json({ error: "Envía al menos un campo para actualizar." });
  }

  try {
    const producto = await prisma.producto.update({ where: { id }, data: datos });
    res.json(producto);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Producto no encontrado." });
    }
    console.error("Error al actualizar producto:", error);
    res.status(500).json({ error: "No se pudo actualizar el producto." });
  }
}

// DELETE /productos/:id
async function eliminarProducto(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "ID de producto inválido." });
  }

  try {
    await prisma.producto.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Producto no encontrado." });
    }
    console.error("Error al eliminar producto:", error);
    res.status(500).json({ error: "No se pudo eliminar el producto." });
  }
}

module.exports = {
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};
