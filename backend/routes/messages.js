const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/Utilisateur');

// POST /api/messages : enregistre le message dans Utilisateur.messages
router.post('/', async (req, res) => {
  try {
    const { texte, productId, token } = req.body || {};
    if (!texte || !texte.trim()) {
      return res.status(400).json({ message: 'Le message est obligatoire.' });
    }

    // Récupération du token directement depuis l'en-tête
    if (!token) return res.status(401).json({ message: 'Token manquant.' });

    // Vérification du token
    const decoded = jwt.verify(token,  'votre_secret_local');
    const userId = decoded.id || decoded._id;
    if (!userId) return res.status(401).json({ message: 'Token invalide.' });

    // Récupération de l'utilisateur
    const user = await Utilisateur.findById(userId);
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable.' });

    // Ajout du message
    user.messages.push({
      texte: texte.trim(),
      product: productId || undefined,
      seller: userId || undefined,
    });
    await user.save();

    return res.status(201).json(user.messages[user.messages.length - 1]);
  } catch (err) {
    console.error('Erreur POST /api/messages:', err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
});

module.exports = router;
