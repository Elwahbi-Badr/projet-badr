const express  = require("express");
const router   = express.Router();
const jwt      = require("jsonwebtoken");

const Favorite = require("../models/Favori");
const Product  = require("../models/Product");

const JWT_SECRET = process.env.JWT_SECRET || "votre_secret_local";

function getUserId(req) {
  try {
    const token = req.cookies?.token;
    if (!token) return null;
    const decoded = jwt.verify(token, JWT_SECRET); 
    return decoded.id;
  } catch {
    return null;        
  }
}


router.get("/", async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.sendStatus(401);

  const favs = await Favorite
    .find({ user: userId })
    .populate("product");
  res.json(favs);
});

router.post("/", async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.sendStatus(401);

  const { productId } = req.body;
  if (!productId) return res.status(400).json({ message: "productId requis" });

  try {
    await Favorite.create({ user: userId, product: productId });
    res.status(201).json({ message: "Ajouté aux favoris" });
  } catch (e) {
    if (e.code === 11000)  
      return res.status(409).json({ message: "Déjà en favoris" });
    res.status(500).json({ message: e.message });
  }
});

router.delete("/:productId", async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.sendStatus(401);

  await Favorite.findOneAndDelete({ user: userId, product: req.params.productId });
  res.json({ message: "Retiré des favoris" });
});

module.exports = router;