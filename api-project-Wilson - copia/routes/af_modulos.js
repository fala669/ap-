const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

router.get('/', async (req, res) => {
  try { const items = await prisma.Modulos.findMany({ include: { aplicativo: true, servicios: true } }); res.json(items); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const item = await prisma.Modulos.findUnique({ where: { id_modulo: id }, include: { aplicativo: true, servicios: true }});
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  try { const created = await prisma.Modulos.create({ data: req.body }); res.status(201).json(created); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updated = await prisma.Modulos.update({ where: { id_modulo: id }, data: req.body });
    res.json(updated);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.Modulos.delete({ where: { id_modulo: id }});
    res.status(204).send();
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
