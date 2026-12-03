// Configuración de Prisma 7 (debe estar en la raíz del proyecto).
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "node seed.js",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
