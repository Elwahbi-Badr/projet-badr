const mongoose = require('mongoose');

const statistiqueAnnonceSchema = new mongoose.Schema({
  id_voiture: { type: mongoose.Schema.Types.ObjectId, ref: 'Voiture', required: true },
  nb_vues: { type: Number, default: 0 }
});

module.exports = mongoose.model('StatistiqueAnnonce', statistiqueAnnonceSchema); 