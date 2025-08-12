import React, { useState } from 'react';
import './DashboardAdmin.css';

function DashboardAdmin() {
  const [form, setForm] = useState({
    marque: '', modele: '', annee: '', kilometrage: '', type: 'neuve', prix: '', description: '', photo: '', id_utilisateur: 'admin',
  });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('Annonce ajoutée (simulation) !');
    setForm({ marque: '', modele: '', annee: '', kilometrage: '', type: 'neuve', prix: '', description: '', photo: '', id_utilisateur: 'admin' });
  };

  if (localStorage.getItem('role') !== 'admin') {
    return <div style={{color:'red',padding:'2rem'}}>Accès refusé : vous n'êtes pas administrateur.</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Ajouter une annonce</h1>
      {message && <div style={{ color: 'green', marginBottom: 10 }}>{message}</div>}
      <form className="dashboard-form" onSubmit={handleSubmit}>
        <input name="marque" placeholder="Marque" value={form.marque} onChange={handleChange} required />
        <input name="modele" placeholder="Modèle" value={form.modele} onChange={handleChange} required />
        <input name="annee" type="number" placeholder="Année" value={form.annee} onChange={handleChange} required />
        <input name="kilometrage" type="number" placeholder="Kilométrage" value={form.kilometrage} onChange={handleChange} required />
        <select name="type" value={form.type} onChange={handleChange} required>
          <option value="neuve">Neuve</option>
          <option value="usagée">Usagée</option>
        </select>
        <input name="prix" type="number" placeholder="Prix" value={form.prix} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <input name="photo" placeholder="URL photo" value={form.photo} onChange={handleChange} />
        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default DashboardAdmin;
