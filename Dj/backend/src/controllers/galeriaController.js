const pool = require("../config/db");

async function crearContenido(req, res) {
  try {
    const { titulo, descripcion } = req.body;
if (!req.file) {
  return res.status(400).json({
    mensaje: "No se recibió archivo"
  });
}

const archivo = req.file.filename;

    // detectar
    const tipo = req.file.mimetype.startsWith("video")
      ? "video"
      : "imagen";

    await pool.query(
      `INSERT INTO galeria (tipo, titulo, descripcion, archivo)
       VALUES (?, ?, ?, ?)`,
      [tipo, titulo, descripcion, archivo]
    );

    res.json({
      mensaje: `${tipo === "video" ? "Video" : "Imagen"} guardado correctamente`
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}

async function obtenerGaleria(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM galeria ORDER BY fecha DESC");

    res.json(rows);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}

async function eliminarContenido(req, res) {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM galeria WHERE id = ?", [id]);

    res.json({
      mensaje: "Elemento eliminado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message  
    });
  }
}

module.exports = {
  crearContenido,
  obtenerGaleria,
  eliminarContenido
};