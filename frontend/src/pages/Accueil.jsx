import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Accueil.css';

function Accueil() {
  const navigate = useNavigate();

  const [category, setCategory] = useState('Toutes');
  const [q, setQ] = useState('');

  const onSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category && category !== 'Toutes') params.set('category', category);
    if (q.trim()) params.set('q', q.trim());
    navigate(`/voitures${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="home-container">

      <div className="cover-section d-flex align-items-center justify-content-center">
        <div className="overlay text-center p-3">
          <h1 className="fw-bold mb-3">Votre voiture, votre style</h1>
          <p className="lead mb-4">
            Trouvez votre prochaine voiture de rêve en quelques clics.
          </p>

          <form onSubmit={onSearch} className="search-form-horizontal row gx-2 gy-2 justify-content-center">
            <div className="col-auto">
              <label htmlFor="category" className="form-label text-white">
                Catégorie
              </label>
              <select
                id="category"
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Toutes</option>
                <option>Sedan</option>
                <option>Sports</option>
                <option>SUV</option>
              </select>
            </div>

            <div className="col-auto">
              <label htmlFor="q" className="form-label text-white">
                Mots‑clés
              </label>
              <input
                id="q"
                className="form-control"
                placeholder="ex: Tesla, diesel…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>

            <div className="col-auto d-flex align-items-end">
              <button type="submit" className="btn btn-primary btn-lg">
                Rechercher
              </button>
            </div>
          </form>
        </div>
      </div>

      <section className="features-section container text-center">
        <h2 className="mb-5">Pourquoi nous choisir ?</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <i className="bi bi-speedometer2 display-4"></i>
              <h5 className="mt-3">Rapide & Fiable</h5>
              <p>Des recherches instantanées et des résultats pertinents.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <i className="bi bi-shield-check display-4"></i>
              <h5 className="mt-3">Sécurité</h5>
              <p>Transactions sécurisées et données protégées.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <i className="bi bi-people display-4"></i>
              <h5 className="mt-3">Support 24/7</h5>
              <p>Une équipe dédiée pour vous accompagner à chaque étape.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section py-5">
        <div className="container">
          <h2 className="text-center mb-4">Ils nous recommandent</h2>
          <div id="testimonialsCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner text-center">
              {[
                {
                  img: 'https://randomuser.me/api/portraits/women/68.jpg',
                  quote: 'Service impeccable et vrai pro.',
                  name: 'Marie Dupont'
                },
                {
                  img: 'https://randomuser.me/api/portraits/men/45.jpg',
                  quote: 'Plateforme intuitive et rapide.',
                  name: 'Jean Martin'
                },
                {
                  img: 'https://randomuser.me/api/portraits/women/21.jpg',
                  quote: 'Je recommande à 100 % !',
                  name: 'Sophie Lemaire'
                }
              ].map((t, idx) => (
                <div
                  key={idx}
                  className={`carousel-item text-center${idx === 0 ? ' active' : ''}`}
                >
                  <img
                    src={t.img}
                    className="rounded-circle mb-3"
                    width="100"
                    alt={`Client ${idx + 1}`}
                  />
                  <blockquote className="blockquote">
                    <p>"{t.quote}"</p>
                    <footer className="blockquote-footer">{t.name}</footer>
                  </blockquote>
                </div>
              ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#testimonialsCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#testimonialsCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>
      </section>

      <section className="cta-section d-flex align-items-center justify-content-center">
        <div className="cta-content text-center">
          <h2 className="mb-3">Prêt à prendre la route ?</h2>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/voitures')}>
            Voir les annonces
          </button>
        </div>
      </section>

      <section className="newsletter-section py-5">
        <div className="container text-center">
          <h4 className="mb-4">Restez informé</h4>
          <form className="row justify-content-center">
            <div className="col-md-4 mb-2">
              <input
                type="email"
                className="form-control"
                placeholder="Votre email"
              />
            </div>
            <div className="col-auto mb-2">
              <button type="submit" className="btn btn-outline-light">
                S'abonner
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Accueil;
