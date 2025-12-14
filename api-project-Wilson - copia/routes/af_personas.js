const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

// Obtener todas las personas
router.get('/', async (req, res) => {
  try {
    const personas = await prisma.personas.findMany({
      include: { usuarios: true, matriculas: true }
    });
    res.json(personas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las personas', details: error.message });
  }
});

// Obtener una persona por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const persona = await prisma.personas.findUnique({
      where: { id_persona: parseInt(id) },
      include: { usuarios: true, matriculas: true }
    });
    if (persona) {
      res.json(persona);
    } else {
      res.status(404).json({ error: 'Persona no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la persona', details: error.message });
  }
});

// Crear una nueva persona
router.post('/', async (req, res) => {
  const { nombre, telefono, direccion, correo, genero, municipio_id, cargo, estado } = req.body;
  try {
    const nuevaPersona = await prisma.personas.create({
      data: {
        nombre,
        telefono,
        direccion,
        correo,
        genero,
        municipio_id,
        cargo,
        estado,
      },
    });
    res.status(201).json(nuevaPersona);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la persona', details: error.message });
  }
});

// Actualizar una persona
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, telefono, direccion, correo, genero, municipio_id, cargo, estado } = req.body;
  try {
    const personaActualizada = await prisma.personas.update({
      where: { id_persona: parseInt(id) },
      data: {
        nombre,
        telefono,
        direccion,
        correo,
        genero,
        municipio_id,
        cargo,
        estado,
      },
    });
    res.json(personaActualizada);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la persona', details: error.message });
  }
});

// Eliminar una persona
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.personas.delete({
      where: { id_persona: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la persona', details: error.message });
  }
});

module.exports = router;
