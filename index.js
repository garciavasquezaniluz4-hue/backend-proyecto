const app = require("./app");

const PORT = process.env.PORT || 3000;

// En local levantamos el servidor; en Vercel se exporta la app.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`API lista en http://localhost:${PORT}`);
  });
}

module.exports = app;

