const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

router.get('/', async (req, res) => {
  try { const items = await prisma.accesos.findMany(); res.json(items); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const item = await prisma.accesos.findUnique({ where: { id_acceso: id }});
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  try { const created = await prisma.accesos.create({ data: req.body }); res.status(201).json(created); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updated = await prisma.accesos.update({ where: { id_acceso: id }, data: req.body });
    res.json(updated);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.accesos.delete({ where: { id_acceso: id }});
    res.status(204).send();
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
