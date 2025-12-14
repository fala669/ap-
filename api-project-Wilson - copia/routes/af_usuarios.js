const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

// Obtener todos los usuarios
router.get('/', async (req, res) => {
  try {
    const usuarios = await prisma.usuarios.findMany({
      include: { persona: true, aplicativo: true }
    });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los usuarios', details: error.message });
  }
});

// Obtener un usuario por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const usuario = await prisma.usuarios.findUnique({
      where: { id_usuario: parseInt(id) },
      include: {
        persona: true,
        aplicativo: true,
        accesos: true,
        credenciales: true,
        permisos: true
      }
    });

    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    res.json(usuario);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el usuario', details: error.message });
  }
});

// Crear usuario
router.post('/', async (req, res) => {
  try {
    const nuevoUsuario = await prisma.usuarios.create({
      data: req.body
    });
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear usuario', details: error.message });
  }
});

// Actualizar usuario
router.put('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const usuarioActualizado = await prisma.usuarios.update({
      where: { id_usuario: parseInt(id) },
      data: req.body
    });

    res.json(usuarioActualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar usuario', details: error.message });
  }
});

// Eliminar usuario
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.usuarios.delete({
      where: { id_usuario: parseInt(id) }
    });

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar usuario', details: error.message });
  }
});

module.exports = router;
