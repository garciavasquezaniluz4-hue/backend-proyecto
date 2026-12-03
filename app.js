const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./docs/openapi");
const productoController = require("./src/productoController");
const carritoController = require("./src/carritoController");
const usuarioController = require("./src/usuarioController");
const pedidoController = require("./src/pedidoController");
const detallePedidoController = require("./src/detallePedidoController");

const app = express();

app.use(express.json());

// Documentación de la API con Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));

// Ruta principal de bienvenida
app.get("/", (req, res) => {
  res.json({
    mensaje: "¡Bienvenido a mi API backend!",
    rutasDisponibles: {
      documentacion: "/api-docs",
      saludo: "/api/saludo",
      usuario: "/api/yo",
      edad: "/api/edad/:anio",
      estado: "/api/estado",
      productos: "POST /api/productos",
      carrito: "POST /api/carrito",
      usuarios: "POST /api/usuarios",
      pedidos: "POST /api/pedidos",
      detallePedido: "POST /api/detalle-pedido",
    },
  });
});

// Ruta de saludo
app.get("/api/saludo", (req, res) => {
  res.json({ mensaje: "Hola desde mi API" });
});

// NIVEL 1: datos del estudiante
app.get("/api/yo", (req, res) => {
  res.json({
    nombre: "Luz Vasquez",
    carrera: "Ing. de Software",
  });
});

// NIVEL 2: cálculo de edad a partir del año de nacimiento
app.get("/api/edad/:anio", (req, res) => {
  const anioNacimiento = Number.parseInt(req.params.anio, 10);
  const anioActual = new Date().getFullYear();

  if (!Number.isInteger(anioNacimiento) || anioNacimiento < 1900 || anioNacimiento > anioActual) {
    return res.status(400).json({ error: "Por favor ingresa un año válido." });
  }

  res.json({
    anioNacimiento,
    edadCalculada: anioActual - anioNacimiento,
  });
});

// Estado del servidor
app.get("/api/estado", (req, res) => {
  res.json({
    ok: true,
    estado: "activo",
    uptimeSegundos: Math.floor(process.uptime()),
  });
});

// POST: crear un producto
app.post("/api/productos", productoController.crearProducto);

// POST: agregar un producto al carrito
app.post("/api/carrito", carritoController.agregarAlCarrito);

// POST: crear un usuario
app.post("/api/usuarios", usuarioController.crearUsuario);

// POST: crear un pedido
app.post("/api/pedidos", pedidoController.crearPedido);

// POST: agregar un detalle a un pedido
app.post("/api/detalle-pedido", detallePedidoController.crearDetallePedido);

// Ruta no encontrada (siempre al final)
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

module.exports = app;
