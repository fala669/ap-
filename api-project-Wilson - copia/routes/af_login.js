// routes/af_login.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { prisma } = require('../index');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

/**
 * POST /api/login
 * Body: { login: string, password: string }
 */
router.post('/', async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({
        error: 'El login y password son requeridos'
      });
    }

    // Buscar credencial usando findFirst (porque login NO es unique)
    const cred = await prisma.credenciales.findFirst({
      where: { login },
      include: {
        usuario: {
          include: {
            persona: true,
            aplicativo: true,
            accesos: true,
            permisos: true
          }
        },
        rol: true
      }
    });

    if (!cred) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Comparar contra hash (o texto plano si aún no has hecho hashing)
    let passwordMatches = false;

    try {
      passwordMatches = await bcrypt.compare(password, cred.password);
    } catch (err) {
      passwordMatches = false;
    }

    // Fallback en caso de que estés usando contraseñas sin hash (texto plano)
    if (!passwordMatches && cred.password === password) {
      passwordMatches = true;
    }

    if (!passwordMatches) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Construir el token JWT

    // 1. Incrementar la versión del token en la base de datos
    const newTokenVersion = (cred.usuario.tokenVersion || 0) + 1;
    await prisma.usuarios.update({
      where: { id_usuario: cred.usuario.id_usuario },
      data: { tokenVersion: newTokenVersion }
    });

    // 2. Construir el payload con la nueva versión del token
    const payload = {
      usuarioId: cred.usuario.id_usuario,
      personaId: cred.usuario.persona_id,
      rolId: cred.rol?.id_rol || null,
      aplicativoId: cred.usuario.aplicativo_id,
      tokenVersion: newTokenVersion // Incluir la nueva versión del token
    };


    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN
    });

    // Respuesta sin enviar password
    const userData = {
      id_usuario: cred.usuario.id_usuario,
      persona: cred.usuario.persona,
      aplicativo: cred.usuario.aplicativo,
      rol: cred.rol ? { id_rol: cred.rol.id_rol, nombre: cred.rol.nombre } : null
    };

    res.json({
      token,
      user: userData,
      expiresIn: JWT_EXPIRES_IN
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      error
: 'Error interno del servidor',
      details: error.message
    });
  }
});
module.exports = { router };