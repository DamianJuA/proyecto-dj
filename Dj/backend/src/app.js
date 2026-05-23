require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const pool = require("./config/db");

// RUTAS
const galeriaRoutes = require("./routes/galeriaRoutes");
const authRoutes = require("./routes/authRoutes");
const resenasRoutes = require("./routes/resenasRoutes");
const mercadoPagoRoutes = require("./routes/mercadopago");

// EXPRESS
const app = express();
app.use(cors());


// SEGURIDAD
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message: { error: "Demasiadas peticiones, intenta más tarde" }
});

app.use(globalLimiter);

// MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ARCHIVOS ESTÁTICOS
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// RUTAS
app.use("/api/galeria", galeriaRoutes);
app.use("/api/admin", authRoutes);
app.use("/api/resenas", resenasRoutes);
app.use("/api/mercadopago", mercadoPagoRoutes);

// RUTA PRINCIPAL
app.get("/", (req, res) => {
  res.send("API Cabinas DJ funcionando");
});

// TEST DB
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT NOW() AS fecha");
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = app;