const dotenv = require("dotenv");
dotenv.config();

const app = require("./src/app");

const PORT = process.env.PORT || 3000;

console.log("JWT_SECRET:", process.env.JWT_SECRET);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log("SERVER ACTIVO: PUERTO 3000 mercadopago");
});