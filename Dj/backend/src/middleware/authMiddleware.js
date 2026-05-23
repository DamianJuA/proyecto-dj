//function verificarToken(req, res, next) {
  //const token = req.headers.authorization;

 // if (!token) {
    //return res.status(401).json({
   //   mensaje: "No autorizado"
 //   });
//}

 // next();
//}

//module.exports = verificarToken;
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;

function verificarToken(req, res, next) {
  if (!SECRET) {
    return res.status(500).json({
      mensaje: "JWT_SECRET no está definido"
    });
  }

  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(403).json({
      mensaje: "No se proporcionó token"
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(403).json({
      mensaje: "Token inválido"
    });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      mensaje: "Token inválido o expirado"
    });
  }
}

module.exports = verificarToken;