const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/Utilisateur');

const JWT_SECRET = process.env.JWT_SECRET || 'votre_secret_local';

router.post('/register', async (req, res) => {
  const { nom, prenom, email, mot_de_passe } = req.body;
  try {
    if (await Utilisateur.findOne({ email })) {
      return res.status(400).json({ message: 'Email déjà utilisé' });
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(mot_de_passe, salt);
    const user = new Utilisateur({ nom, prenom, email, mot_de_passe: hash });
    await user.save();
    res.status(201).json({ message: 'Inscription réussie' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post('/logout', (req, res) => {
  res
    .clearCookie('token', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
    .clearCookie('userInfo', { sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
    .status(200)
    .json({ message: 'Déconnexion réussie' });
});

router.post('/login', async (req, res) => {
  const { email, mot_de_passe } = req.body;
  try {
    const user = await Utilisateur.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }
    const isMatch = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    if (!isMatch) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res
      .cookie('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 3600_000, 
      })
      .cookie(
        'userInfo',
        JSON.stringify({
          id: user._id,
          nom: user.nom,
          email: user.email,
          role: user.role,
        }),
        {
          httpOnly: false,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
        }
      )
      .status(200)
      .json({
        message: 'Connexion réussie',
        token,
        user: {
          id: user._id,
          nom: user.nom,
          email: user.email,
          role: user.role,
        },
      });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
});


module.exports = router;
