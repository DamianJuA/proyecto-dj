const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function login(req, res) {
  try {
    const { email, password } = req.body;

    console.log("Email recibido:", email);

    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE email = ?",
      [email]
    );

    console.log("Resultado de rows:", rows);

    if (rows.length === 0) {
      return res.status(401).json({
        mensaje: "Usuario no encontrado"
      });
    }

    const user = rows[0];

    const passwordValida = await bcrypt.compare(
      password,
      user.password
    );

    console.log("¿Password válida?", passwordValida);

    if (!passwordValida) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "2h"
      }
    );

    return res.json({
      mensaje: "Login exitoso",
      token
    });

  } catch (error) {
    console.error("ERROR LOGIN:", error);
    return res.status(500).json({
      error: error.message
    });
  }
}

module.exports = {
  login
};

//console.log("JWT_SECRET:", process.env.JWT_SECRET);

