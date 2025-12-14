const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

// GET ALL
router.get('/', async (req, res) => {
  try {
    const items = await prisma.cursos.findMany({
      include: { area: true, programa: true, matriculas: true }
    });
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET BY ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const item = await prisma.cursos.findUnique({
      where: { id_curso: id },
      include: { area: true, programa: true, matriculas: true }
    });

    if (!item) return res.status(404).json({ error: 'No encontrado' });

    res.json(item);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST (conversión de fechas)
router.post('/', async (req, res) => {
  try {
    const body = req.body;

    const data = {
      ...body,
      fecha_inicio: body.fecha_inicio ? new Date(body.fecha_inicio) : undefined,
      fecha_fin: body.fecha_fin ? new Date(body.fecha_fin) : undefined,
      fin_lectiva: body.fin_lectiva ? new Date(body.fin_lectiva) : undefined
    };

    const created = await prisma.cursos.create({ data });

    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PUT (conversion también)
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const body = req.body;

    const data = {
      ...body,
      fecha_inicio: body.fecha_inicio ? new Date(body.fecha_inicio) : undefined,
      fecha_fin: body.fecha_fin ? new Date(body.fecha_fin) : undefined,
      fin_lectiva: body.fin_lectiva ? new Date(body.fin_lectiva) : undefined
    };

    const updated = await prisma.cursos.update({
      where: { id_curso: id },
      data
    });

    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.cursos.delete({ where: { id_curso: id } });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
