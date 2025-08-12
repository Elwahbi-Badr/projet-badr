const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
router.get("/", async (req, res) => {
  const list = await Product.find();
  res.json(list);
});

router.get("/:id", async (req, res) => {
  try {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.sendStatus(404);
    res.json(prod);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, category, price, stock, imageUrl, description } = req.body;

    if (!name || !price || !imageUrl)
      return res.status(400).json({ message: "Champs obligatoires manquants" });

    const prod = await Product.create({
      name,
      category,
      price,
      stock,
      imageUrl,
      description,
   });
  res.status(201).json(prod);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});
module.exports = router;
