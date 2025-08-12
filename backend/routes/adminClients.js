// routes/adminClients.js
const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const Utilisateur = require('../models/Utilisateur');

// Helpers
const pick = (obj, keys) =>
  keys.reduce((acc, k) => (obj[k] !== undefined ? (acc[k] = obj[k], acc) : acc), {});
const paging = (req) => {
  const page  = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
};

// GET /api/admin/clients?page=1&limit=20&search=dupont
router.get('/', async (req, res) => {
  try {
    const { page, limit, skip } = paging(req);
    const q = req.query.search?.trim();
    const filter = { role: 'client' };
    if (q) {
      filter.$or = [
        { nom:    { $regex: q, $options: 'i' } },
        { email:  { $regex: q, $options: 'i' } },
      ];
    }

    const [items, total] = await Promise.all([
      Utilisateur.find(filter).select('-mot_de_passe').skip(skip).limit(limit).sort({ createdAt: -1 }),
      Utilisateur.countDocuments(filter),
    ]);

    res.json({ items, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// GET /api/admin/clients/:id
router.get('/:id', async (req, res) => {
  try {
    const u = await Utilisateur.findOne({ _id: req.params.id, role: 'client' }).select('-mot_de_passe');
    if (!u) return res.status(404).json({ message: 'Client introuvable' });
    res.json(u);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// POST /api/admin/clients
// body: { nom, email, mot_de_passe }
router.post('/', async (req, res) => {
  try {
    const { nom, email, mot_de_passe } = req.body;
    console.log(req.body);
    if (!nom || !email || !mot_de_passe) {
      return res.status(400).json({ message: "Nom, email et mot de passe sont requis" });
    }
  
    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

    const newUser = await Utilisateur.create({
      nom,
      email,
      mot_de_passe: hashedPassword,
      role: 'client'
    });

    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/admin/clients/:id
// body: { nom?, email?, mot_de_passe? }
router.put('/:id', async (req, res) => {
  try {
    const data = pick(req.body || {}, ['nom', 'email', 'mot_de_passe']);
    if (data.mot_de_passe) {
      data.mot_de_passe = await bcrypt.hash(data.mot_de_passe, 10);
    }

    const updated = await Utilisateur.findOneAndUpdate(
      { _id: req.params.id, role: 'client' },
      data,
      { new: true, runValidators: true }
    ).select('-mot_de_passe');

    if (!updated) return res.status(404).json({ message: 'Client introuvable' });
    res.json(updated);
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: 'Email déjà utilisé' });
    res.status(500).json({ message: e.message });
  }
});

// DELETE /api/admin/clients/:id
router.delete('/:id', async (req, res) => {
  try {
    const del = await Utilisateur.findOneAndDelete({ _id: req.params.id, role: 'client' });
    if (!del) return res.status(404).json({ message: 'Client introuvable' });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;
