require("dotenv").config();
const prisma = require("./prismaClient");

async function main() {
  await prisma.carrito.deleteMany();
  await prisma.producto.deleteMany();

  await prisma.producto.createMany({
    data: [
      { nombre: "michilaptop Gamer", precio: 2500 },
      { nombre: "michilaptop Gamer", precio: 2500 },
      { nombre: "michilaptop Gamer", precio: 2500 },
      { nombre: "michilaptop Gamer", precio: 2500 },
      { nombre: "michilaptop Gamer", precio: 2500 },
    ],
  });

  const productos = await prisma.producto.findMany({ orderBy: { id: "asc" } });
  const cantidades = [1, 2, 1, 3, 2];

  await prisma.carrito.createMany({
    data: productos.map((producto, indice) => ({
      producto_id: producto.id,
      cantidad: cantidades[indice],
    })),
  });

  const conteos = {
    productos: await prisma.producto.count(),
    carrito: await prisma.carrito.count(),
  };
  console.log("Datos registrados:", conteos);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
