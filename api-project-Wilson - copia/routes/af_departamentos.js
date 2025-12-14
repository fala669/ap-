const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

// Obtener todos los departamentos
router.get('/', async (req, res) => {
  try {
    const departamentos = await prisma.departamentos.findMany();
    res.json(departamentos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los departamentos', details: error.message });
  }
});

// Obtener un departamento por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const departamento = await prisma.departamentos.findUnique({
      where: { id_departamento: parseInt(id) },
      include: { municipios: true } // Incluir municipios relacionados
    });
    if (departamento) {
      res.json(departamento);
    } else {
      res.status(404).json({ error: 'Departamento no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el departamento', details: error.message });
  }
});

// Crear un nuevo departamento
router.post('/', async (req, res) => {
  const { nombre } = req.body;
  try {
    const nuevoDepartamento = await prisma.departamentos.create({
      data: { nombre },
    });
    res.status(201).json(nuevoDepartamento);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el departamento', details: error.message });
  }
});

// Actualizar un departamento
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;
  try {
    const departamentoActualizado = await prisma.departamentos.update({
      where: { id_departamento: parseInt(id) },
      data: { nombre },
    });
    res.json(departamentoActualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el departamento', details: error.message });
  }
});

// Eliminar un departamento
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.departamentos.delete({
      where: { id_departamento: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el departamento', details: error.message });
  }
});

module.exports = router;
