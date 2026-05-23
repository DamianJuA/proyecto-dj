//const express = require("express");
//const router = express.Router();
//const authController = require("../controllers/authController");

//router.post("/login", authController.login);

//module.exports = router;

const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const verificarToken = require("../middleware/authMiddleware");

// Login
router.post("/login", authController.login);

// Verificar si el token es válido
router.get("/verify", verificarToken, (req, res) => {
  res.json({
    ok: true,
    usuario: req.user
  });
});

module.exports = router;

