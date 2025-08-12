import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Vendre.css";

export default function Vendre() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name:        "",
    category:    "",
    price:       "",
    stock:       "",
    imageUrl:    "",
    description: "",
  });
  const [error, setError]   = useState("");
  const [done,  setDone]    = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post(
        "http://localhost:5000/products", 
        {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
        },
        { withCredentials: true }
      );
      setDone(true);
      setTimeout(() => navigate("/voitures"), 1500); 
    } catch (err) {
      setError(
        err.response?.data?.message || "Erreur lors de l’envoi du formulaire"
      );
    }
  };

  return (
    <div className="vendre-bg">
      <div className="vendre-card">
        <h1 className="vendre-title">Déposer une annonce</h1>

        {done ? (
          <p className="vendre-success">
            ✅ Annonce publiée ! Redirection…
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="vendre-form">
            <input
              type="text"
              name="name"
              placeholder="Nom du véhicule"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="category"
              placeholder="Catégorie (ex. SUV, Berline…)"
              value={form.category}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="price"
              placeholder="Prix (€)"
              value={form.price}
              onChange={handleChange}
              min="0"
              required
            />
            <input
              type="number"
              name="stock"
              placeholder="Kilométrage"
              value={form.stock}
              onChange={handleChange}
              min="0"
              required
            />
            <input
              type="url"
              name="imageUrl"
              placeholder="URL de la photo"
              value={form.imageUrl}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Description détaillée"
              value={form.description}
              onChange={handleChange}
              rows={4}
              required
            />

            <button type="submit" className="vendre-btn">
              Publier
            </button>

            {error && <p className="vendre-error">{error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
