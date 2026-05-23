const express = require("express");
const router = express.Router();

const rateLimit = require("express-rate-limit");

const verificarToken = require("../middleware/authMiddleware");

const controller = require("../controllers/resenasController");

// 
const resenasLimiter = rateLimit({

  windowMs: 60 * 60 * 1000,                                          // 1 hora

  max: 6,                                                           // es la parte que permite mandar reseñas es decir 5

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: "Demasiadas reseñas enviadas, intenta más tarde"
  }

});
// 
// PÚBLICAS

router.post(
  "/",
  resenasLimiter,
  controller.crearResena
);

router.get(
  "/publicas",
  controller.obtenerResenasPublicas
);

// 
// ADMIN PROTEGIDAS
// 

router.get(
  "/admin",
  verificarToken,
  controller.obtenerTodas
);

router.put(
  "/:id/estado",
  verificarToken,
  controller.actualizarEstado
);

router.put(
  "/:id",
  verificarToken,
 controller.editarResena
);

router.delete(
  "/:id",
  verificarToken,
  controller.eliminarResena
);

module.exports = router;