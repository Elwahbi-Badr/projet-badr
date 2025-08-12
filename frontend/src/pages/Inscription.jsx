import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Inscription.css";

function Inscription() {
  const [form, setForm] = useState({
   nom: "",
   email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
   }
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        nom: form.nom,
        prenom: "",                 
        email: form.email,
        mot_de_passe: form.password,
      });
      setMessage("Inscription réussie !");
      setError("");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || "Erreur lors de l'inscription"
     );
    }
  };


  return (
    <div className="register-container">
      <h1>Inscription</h1>
      <form className="register-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={form.nom}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirmer le mot de passe"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        <button type="submit">S'inscrire</button>
        {error && <div style={{ color: "red", marginTop: 10 }}>{error}</div>}
        {message && (
          <div style={{ color: "green", marginTop: 10 }}>{message}</div>
        )}
      </form>
      <div style={{ marginTop: 16 }}>
        Déjà un compte ? <a href="/login">Connectez-vous</a>
      </div>
    </div>
  );
}

export default Inscription;
