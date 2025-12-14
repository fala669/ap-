const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

// Obtener todos los municipios
router.get('/', async (req, res) => {
  try {
    const municipios = await prisma.municipios.findMany({
      include: { departamento: true }
    });
    res.json(municipios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los municipios', details: error.message });
  }
});

// Obtener un municipio por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const municipio = await prisma.municipios.findUnique({
      where: { id_municipio: parseInt(id) },
      include: { departamento: true, ambientes: true }
    });
    if (municipio) {
      res.json(municipio);
    } else {
      res.status(404).json({ error: 'Municipio no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el municipio', details: error.message });
  }
});

// Crear un nuevo municipio
router.post('/', async (req, res) => {
  const { nombre, departamento_id } = req.body;
  try {
    const nuevoMunicipio = await prisma.municipios.create({
      data: {
        nombre,
        departamento: { connect: { id_departamento: departamento_id } }
      },
    });
    res.status(201).json(nuevoMunicipio);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el municipio', details: error.message });
  }
});

// Actualizar un municipio
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, departamento_id } = req.body;
  try {
    const data = { nombre };
    if (departamento_id) {
      data.departamento = { connect: { id_departamento: departamento_id } };
    }
    const municipioActualizado = await prisma.municipios.update({
      where: { id_municipio: parseInt(id) },
      data,
    });
    res.json(municipioActualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el municipio', details: error.message });
  }
});

// Eliminar un municipio
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.municipios.delete({
      where: { id_municipio: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el municipio', details: error.message });
  }
});

module.exports = router;
