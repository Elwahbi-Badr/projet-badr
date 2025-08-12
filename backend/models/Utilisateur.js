const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Voiture', required: false },
    seller:  { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: false },
    texte:   { type: String, required: true },
    statut:  { type: String, enum: ['envoye', 'lu'], default: 'envoye' }
  },
  { timestamps: true }
);

const utilisateurSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mot_de_passe: { type: String, required: true },
  role: { type: String, enum: ['client', 'administrateur'], default: 'client' },
  date_inscription: { type: Date, default: Date.now },

  messages: [messageSchema],
});

module.exports = mongoose.model('Utilisateur', utilisateurSchema);
