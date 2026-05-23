// src/controllers/resenasController.js

const pool = require("../config/db");

/**
 * Crear una nueva reseña
 */
async function crearResena(req, res) {
  try {
    const { nombre, comentario, calificacion } = req.body;

    // Validaciones básicas
    if (!nombre || !comentario || !calificacion) {
      return res.status(400).json({
        error: "Todos los campos son obligatorios"
      });
    }

    await pool.query(
      `
      INSERT INTO resenas
      (nombre, comentario, calificacion, estado)
      VALUES (?, ?, ?, 'aprobada')
      `,
      [nombre, comentario, calificacion]
    );

    res.json({
      mensaje: "Reseña enviada correctamente"
    });

  } catch (error) {
    console.error("Error al crear reseña:", error);

    res.status(500).json({
      error: error.message
    });
  }
}

/**
 * Obtener únicamente reseñas aprobadas
 */
async function obtenerResenasPublicas(req, res) {
  try {
    const [rows] = await pool.query(`
      SELECT *
      FROM resenas
      WHERE estado = 'aprobada'
      ORDER BY fecha DESC
    `);

    res.json(rows);

  } catch (error) {
    console.error("Error al obtener reseñas públicas:", error);

    res.status(500).json({
      error: error.message
    });
  }
}

/**
 * Obtener todas las reseñas (panel admin)
 */
async function obtenerTodas(req, res) {
  try {
    const [rows] = await pool.query(`
      SELECT *
      FROM resenas
      ORDER BY fecha DESC
    `);

    res.json(rows);

  } catch (error) {
    console.error("Error al obtener todas las reseñas:", error);

    res.status(500).json({
      error: error.message
    });
  }
}

/**
 * Aprobar / rechazar reseña
 */
async function actualizarEstado(req, res) {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    await pool.query(
      `UPDATE resenas SET estado = ? WHERE id = ?`,
      [estado, id]
    );

    res.json({
      mensaje: "Estado actualizado correctamente"
    });

  } catch (error) {
    console.error("Error al actualizar estado:", error);

    res.status(500).json({
      error: error.message
    });
  }
}

/**
 * Editar reseña
 */
async function editarResena(req, res) {
  try {
    const { id } = req.params;
    const { nombre, comentario, calificacion } = req.body;

    await pool.query(
      `
      UPDATE resenas
      SET nombre = ?, comentario = ?, calificacion = ?
      WHERE id = ?
      `,
      [nombre, comentario, calificacion, id]
    );

    res.json({
      mensaje: "Reseña actualizada correctamente"
    });

  } catch (error) {
    console.error("Error al editar reseña:", error);

    res.status(500).json({
      error: error.message
    });
  }
}

/**
 * Eliminar reseña
 */
async function eliminarResena(req, res) {
  try {
    const { id } = req.params;

    await pool.query(
      `DELETE FROM resenas WHERE id = ?`,
      [id]
    );

    res.json({
      mensaje: "Reseña eliminada correctamente"
    });

  } catch (error) {
    console.error("Error al eliminar reseña:", error);

    res.status(500).json({
      error: error.message
    });
  }
}

module.exports = {
  crearResena,
  obtenerResenasPublicas,
  obtenerTodas,
  actualizarEstado,
  editarResena,
  eliminarResena
};