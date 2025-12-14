const express = require('express');
const router = express.Router();
const { prisma } = require('../index');

router.get('/', async (req, res) => {
  try { const items = await prisma.roles.findMany({ include: { aplicativo: true, credenciales: true } }); res.json(items); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const item = await prisma.roles.findUnique({ where: { id_rol: id }, include: { aplicativo: true, credenciales: true }});
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  try { const created = await prisma.roles.create({ data: req.body }); res.status(201).json(created); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updated = await prisma.roles.update({ where: { id_rol: id }, data: req.body });
    res.json(updated);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.roles.delete({ where: { id_rol: id }});
    res.status(204).send();
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
