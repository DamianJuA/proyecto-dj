const express = require("express");
const multer = require("multer");
const path = require("path");

const galeriaController = require("../controllers/galeriaController");
const verificarToken = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const nombre = Date.now() + path.extname(file.originalname);
    cb(null, nombre);
  }
});

const upload = multer({ storage });

// 🔒 PROTEGIDO
router.get("/", verificarToken, galeriaController.obtenerGaleria);

router.post(
  "/",
  verificarToken,
  upload.single("archivo"),
  galeriaController.crearContenido
);

router.delete(
  "/:id",
  verificarToken,
  galeriaController.eliminarContenido
);

router.get("/", galeriaController.obtenerGaleria);

module.exports = router;