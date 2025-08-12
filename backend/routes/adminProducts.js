// routes/adminProducts.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// helpers
const paging = (req) => {
  const page  = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
};

// GET /api/admin/products?page=1&limit=20&category=Recycled&search=golf
router.get('/', async (req, res) => {
  try {
    const { page, limit, skip } = paging(req);
    const filter = {};
    if (req.query.category) filter.category = req.query.category;

    const q = req.query.search?.trim();
    if (q) {
      filter.$or = [
        { name:        { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category:    { $regex: q, $options: 'i' } },
      ];
    }

    const [items, total] = await Promise.all([
      Product.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Product.countDocuments(filter),
    ]);

    res.json({ items, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// GET /api/admin/products/:id
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Produit introuvable' });
    res.json(p);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// POST /api/admin/products
// body: { name, price, imageUrl, description?, category?, stock? }
router.post('/', async (req, res) => {
  try {
    const { name, price, imageUrl } = req.body || {};
    if (!name || price == null || !imageUrl)
      return res.status(400).json({ message: 'name, price et imageUrl sont requis' });

    const created = await Product.create(req.body);
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// PUT /api/admin/products/:id
router.put('/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Produit introuvable' });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// DELETE /api/admin/products/:id
router.delete('/:id', async (req, res) => {
  try {
    const del = await Product.findByIdAndDelete(req.params.id);
    if (!del) return res.status(404).json({ message: 'Produit introuvable' });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// OPTIONNEL: suppression multiple
// DELETE /api/admin/products  body: { ids: [...] }
router.delete('/', async (req, res) => {
  try {
    const ids = req.body?.ids;
    if (!Array.isArray(ids) || ids.length === 0)
      return res.status(400).json({ message: 'ids doit être un tableau non vide' });

    const result = await Product.deleteMany({ _id: { $in: ids } });
    res.json({ deletedCount: result.deletedCount });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;
