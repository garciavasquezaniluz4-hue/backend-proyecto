const openapi = {
  openapi: "3.0.3",
  info: {
    title: "API Backend Proyecto",
    description: "Documentación de los endpoints de la API (niveles 1 y 2).",
    version: "1.0.0",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local",
    },
  ],
  paths: {
    "/api/saludo": {
      get: {
        tags: ["General"],
        summary: "Saludo de prueba",
        description: "Devuelve un mensaje de bienvenida.",
        responses: {
          200: {
            description: "Saludo correcto",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    mensaje: { type: "string", example: "Hola desde mi API" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/yo": {
      get: {
        tags: ["General"],
        summary: "Datos del estudiante",
        description: "Devuelve el nombre y la carrera del estudiante.",
        responses: {
          200: {
            description: "Datos obtenidos correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    nombre: { type: "string", example: "Luz Vasquez" },
                    carrera: { type: "string", example: "Ing. de Software" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/edad/{anio}": {
      get: {
        tags: ["General"],
        summary: "Calcular edad",
        description: "Calcula la edad a partir del año de nacimiento.",
        parameters: [
          {
            name: "anio",
            in: "path",
            required: true,
            description: "Año de nacimiento (entre 1900 y el año actual)",
            schema: { type: "integer", example: 2000 },
          },
        ],
        responses: {
          200: {
            description: "Edad calculada correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    anioNacimiento: { type: "integer", example: 2000 },
                    edadCalculada: { type: "integer", example: 26 },
                  },
                },
              },
            },
          },
          400: {
            description: "Año inválido",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    error: { type: "string", example: "Por favor ingresa un año válido." },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/estado": {
      get: {
        tags: ["General"],
        summary: "Estado del servidor",
        description: "Devuelve el estado y el tiempo de actividad del servidor.",
        responses: {
          200: {
            description: "Servidor activo",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    ok: { type: "boolean", example: true },
                    estado: { type: "string", example: "activo" },
                    uptimeSegundos: { type: "integer", example: 120 },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/productos": {
      post: {
        tags: ["Productos"],
        summary: "Crear un producto",
        description: "Registra un nuevo producto en la base de datos.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProductoInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Producto creado correctamente",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Producto" },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          500: {
            description: "Error del servidor",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
    "/api/carrito": {
      post: {
        tags: ["Carrito"],
        summary: "Agregar un producto al carrito",
        description: "Agrega un producto existente al carrito con una cantidad.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CarritoInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Producto agregado al carrito",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CarritoItem" },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          404: {
            description: "Producto no encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          500: {
            description: "Error del servidor",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
    "/api/usuarios": {
      post: {
        tags: ["Usuarios"],
        summary: "Crear un usuario",
        description: "Registra un usuario con nombre y email único.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UsuarioInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Usuario creado correctamente",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Usuario" },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          409: {
            description: "El email ya está registrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          500: {
            description: "Error del servidor",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
    "/api/pedidos": {
      post: {
        tags: ["Pedidos"],
        summary: "Crear un pedido",
        description: "Crea un pedido para un usuario existente.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PedidoInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Pedido creado correctamente",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Pedido" },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          404: {
            description: "Usuario no encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          500: {
            description: "Error del servidor",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
    "/api/detalle-pedido": {
      post: {
        tags: ["Pedidos"],
        summary: "Agregar un detalle a un pedido",
        description: "Agrega un producto al pedido y actualiza su total.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/DetallePedidoInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Detalle agregado correctamente",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/DetallePedidoResponse" },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          404: {
            description: "Pedido o producto no encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
          500: {
            description: "Error del servidor",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Producto: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          nombre: { type: "string", example: "Laptop Gamer" },
          precio: { type: "number", example: 2500 },
        },
      },
      ProductoInput: {
        type: "object",
        required: ["nombre", "precio"],
        properties: {
          nombre: { type: "string", example: "Laptop Gamer" },
          precio: { type: "number", example: 2500 },
        },
      },
      CarritoItem: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          producto_id: { type: "integer", example: 1 },
          cantidad: { type: "integer", example: 2 },
        },
      },
      CarritoInput: {
        type: "object",
        required: ["producto_id"],
        properties: {
          producto_id: { type: "integer", example: 1 },
          cantidad: { type: "integer", example: 1, minimum: 1, default: 1 },
        },
      },
      Usuario: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          nombre: { type: "string", example: "Luz Vasquez" },
          email: { type: "string", example: "luz@example.com" },
        },
      },
      UsuarioInput: {
        type: "object",
        required: ["nombre", "email"],
        properties: {
          nombre: { type: "string", example: "Luz Vasquez" },
          email: { type: "string", example: "luz@example.com" },
        },
      },
      Pedido: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          usuario_id: { type: "integer", example: 1 },
          total: { type: "number", example: 0 },
          estado: { type: "string", example: "pendiente" },
          creadoEn: { type: "string", format: "date-time", example: "2026-12-03T10:00:00.000Z" },
        },
      },
      PedidoInput: {
        type: "object",
        required: ["usuario_id"],
        properties: {
          usuario_id: { type: "integer", example: 1 },
          estado: { type: "string", example: "pendiente" },
        },
      },
      DetallePedido: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          pedido_id: { type: "integer", example: 1 },
          producto_id: { type: "integer", example: 1 },
          cantidad: { type: "integer", example: 2 },
          precio_unitario: { type: "number", example: 2500 },
        },
      },
      DetallePedidoInput: {
        type: "object",
        required: ["pedido_id", "producto_id"],
        properties: {
          pedido_id: { type: "integer", example: 1 },
          producto_id: { type: "integer", example: 1 },
          cantidad: { type: "integer", example: 1, minimum: 1, default: 1 },
          precio_unitario: { type: "number", example: 2500 },
        },
      },
      DetallePedidoResponse: {
        type: "object",
        properties: {
          detalle: { $ref: "#/components/schemas/DetallePedido" },
          total: { type: "number", example: 2500 },
        },
      },
      Error: {
        type: "object",
        properties: {
          error: { type: "string", example: "Datos inválidos." },
        },
      },
    },
  },
};

module.exports = openapi;
