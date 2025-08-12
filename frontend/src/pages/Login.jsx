import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        mot_de_passe: password
      },{ withCredentials: true});
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
     localStorage.setItem('email', user.email);
      if (user.role === 'administrateur') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Erreur de connexion'
      );
    }
  };
  return (
    <div className="login3-container">
      <div className="login3-left">
        <h1 className="login3-title">Connexion</h1>
        <form className="login3-form" onSubmit={handleSubmit}>
          <label htmlFor="email" className="login3-label">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Entrez votre email"
            required
            className="login3-input"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label htmlFor="password" className="login3-label">Mot de passe</label>
          <input
            id="password"
            type="password"
            placeholder="********"
            required
            className="login3-input"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <div className="login3-row">
            <div>
              <input type="checkbox" id="remember" />
              <label htmlFor="remember" style={{marginLeft: 6, fontSize: 14}}>Se souvenir de moi</label>
            </div>
            <a href="#" className="login3-link">Mot de passe oublié ?</a>
          </div>

          <button type="submit" className="login3-btn login3-btn-main">Se connecter</button>
          {error && <div style={{color: "red", marginTop: 10}}>{error}</div>}
        </form>
        <div className="login3-footer">
          Pas encore de compte ? <a href="/register" className="login3-link">Inscrivez-vous!</a>
        </div>
      </div>
      <div className="login3-right">
        <img src="/images/car-login.jpg" alt="Voiture" className="login3-cover" />
      </div>
    </div>
  );
}

export default Login;