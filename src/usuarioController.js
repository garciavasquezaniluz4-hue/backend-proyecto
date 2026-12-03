const prisma = require("../prismaClient");

// POST /usuarios
async function crearUsuario(req, res) {
  const nombre = typeof req.body?.nombre === "string" ? req.body.nombre.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";

  if (nombre === "") {
    return res.status(400).json({ error: "El nombre es obligatorio y debe ser texto." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "El email es obligatorio y debe ser válido." });
  }

  try {
    const usuario = await prisma.usuario.create({ data: { nombre, email } });
    res.status(201).json(usuario);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ error: "Ya existe un usuario con ese email." });
    }
    console.error("Error al crear usuario:", error);
    res.status(500).json({ error: "No se pudo crear el usuario." });
  }
}

module.exports = {
  crearUsuario,
};
