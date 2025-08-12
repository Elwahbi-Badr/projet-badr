const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  id_expediteur: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  id_destinataire: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  contenu: { type: String, required: true },
  date_envoi: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', messageSchema); 