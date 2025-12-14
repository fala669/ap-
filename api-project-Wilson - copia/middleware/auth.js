// middleware/auth.js
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) {
    return res.status(401).json({ error: 'Acceso denegado. Token no proporcionado.' });
  }

  try {
    // 1. Verificar el token JWT
    const payload = jwt.verify(token, JWT_SECRET);
    
    const { usuarioId, tokenVersion } = payload;

    // 2. Buscar la versión actual del token en la base de datos
    const user = await prisma.usuarios.findUnique({
      where: { id_usuario: usuarioId },
      select: { tokenVersion: true }
    });

    if (!user) {
      return res.status(403).json({ error: 'Token inválido. Usuario no encontrado.' });
    }

    // 3. Comparar la versión del token del JWT con la de la base de datos
    if (user.tokenVersion !== tokenVersion) {
      // Si no coinciden, el token es antiguo y debe ser invalidado
      return res.status(403).json({ error: 'Token inválido. Se ha generado un token más reciente para este usuario.' });
    }

    // 4. Si todo es correcto, adjuntar el payload a la solicitud y continuar
    req.user = payload;
    next();

  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expirado.' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(403).json({ error: 'Token inválido.' });
    }
    console.error('Error en el middleware de autenticación:', err);
    return res.status(500).json({ error: 'Error interno del servidor al autenticar.' });
  }
};

module.exports = authenticateToken;
