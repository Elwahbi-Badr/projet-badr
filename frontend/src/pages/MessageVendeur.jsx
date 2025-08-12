// src/pages/MessageVendeur.jsx
import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import "./MessageVendeur.css";

export default function MessageVendeur() {
  const { id }   = useParams();              // id du produit
  const nav      = useNavigate();
  const [msg, setMsg] = useState({ nom:"", email:"", corps:"" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

const token = localStorage.getItem('token');
   console.log("Token:", token);
  const onChange = e => setMsg({ ...msg, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!msg.corps.trim()) return;

    setSending(true);
    try {
      const r = await fetch('http://localhost:5000/api/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    texte: msg.corps,
    productId: id,
    token: token
  })
});


      if (!r.ok) {
        const err = await r.json().catch(() => ({}));
        alert(err.message || "Erreur lors de l'envoi du message.");
        setSending(false);
        return;
      }

      setSent(true);
      setTimeout(() => nav("/voitures"), 1500);
    } catch (err) {
      console.error(err);
      alert("Erreur réseau.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="msg-wrap">
      <div className="msg-card">
        <h1>Contacter le vendeur</h1>
        <p style={{marginBottom:"1.4rem"}}>Produit n° {id}</p>

        {sent ? (
          <p className="msg-ok">✅ Message envoyé ! Redirection…</p>
        ) : (
          <form onSubmit={handleSubmit} className="msg-form">
            <input
              name="nom"
              placeholder="Votre nom"
              value={msg.nom}
              onChange={onChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Votre email"
              value={msg.email}
              onChange={onChange}
              required
            />
            <textarea
              name="corps"
              placeholder="Écrivez votre message…"
              rows={4}
              value={msg.corps}
              onChange={onChange}
              required
            />
            <button type="submit" className="msg-btn" disabled={sending}>
              {sending ? 'Envoi…' : 'Envoyer'}
            </button>
            <Link to={-1} className="msg-retour">← Annuler</Link>
          </form>
        )}
      </div>
    </div>
  );
}
