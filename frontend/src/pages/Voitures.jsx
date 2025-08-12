import React, { useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";
import { FaHeart, FaRegHeart, FaEnvelope } from "react-icons/fa";

import { getFavs, addFav, removeFav } from "./favStorage";
import "./Voitures.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Voitures() {
  const location = useLocation();

  const [produits, setProduits] = useState([]);
  const [favs, setFavs] = useState(getFavs());
  const isLoggedIn = !!localStorage.getItem("token");

  // Filtres locaux
  const [filtreCategorie, setFiltreCategorie] = useState("Toutes");
  const [prixMin, setPrixMin] = useState(0);
  const [prixMax, setPrixMax] = useState(1000);
  const [stockMin, setStockMin] = useState(0);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("price_asc");

  // 1) Récupère les produits
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get("http://localhost:5000/products", {
          withCredentials: true,
        });
        setProduits(res.data);
      } catch (err) {
        console.error("Erreur GET /products :", err);
      }
    })();
  }, []);

  // 2) Applique automatiquement les filtres venant de l'accueil via query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get("category");
    const qParam = params.get("q");

    if (cat) setFiltreCategorie(cat);
    if (qParam) setSearch(qParam);
  }, [location.search]);

  // Sync favoris depuis localStorage (si la page reste ouverte)
  useEffect(() => {
    const sync = () => setFavs(getFavs());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const categories = [
    "Toutes",
    ...Array.from(new Set(produits.map((p) => p.category).filter(Boolean))),
  ];

  const produitsFiltres = useMemo(() => {
    let list = produits.filter(
      (p) =>
        (filtreCategorie === "Toutes" || p.category === filtreCategorie) &&
        p.price >= prixMin &&
        p.price <= prixMax &&
        p.stock >= stockMin &&
        `${p.name} ${p.description || ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
    );

    const sortMap = {
      price_asc: (a, b) => a.price - b.price,
      price_desc: (a, b) => b.price - a.price,
      name_asc: (a, b) => a.name.localeCompare(b.name),
      name_desc: (a, b) => b.name.localeCompare(a.name),
    };
    return list.sort(sortMap[sort]);
  }, [produits, filtreCategorie, prixMin, prixMax, stockMin, search, sort]);

  const settings = {
    dots: true,
    infinite: produitsFiltres.length > 3,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="voitures-bg">
      <div className="voitures-card">
        <h1 className="voitures-title">Rechercher un produit</h1>

        {/* Barre de filtres (inchangée) */}
        <div className="voitures-filtres">
          <input
            type="text"
            placeholder="Mots-clés…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filtreCategorie}
            onChange={(e) => setFiltreCategorie(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={prixMin}
            onChange={(e) => setPrixMin(+e.target.value)}
            placeholder="Prix min"
          />
          <input
            type="number"
            min="0"
            value={prixMax}
            onChange={(e) => setPrixMax(+e.target.value)}
            placeholder="Prix max"
          />

          <input
            type="number"
            min="0"
            value={stockMin}
            onChange={(e) => setStockMin(+e.target.value)}
            placeholder="Stock min"
          />

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="price_asc">Prix ↑</option>
            <option value="price_desc">Prix ↓</option>
            <option value="name_asc">Nom A-Z</option>
            <option value="name_desc">Nom Z-A</option>
          </select>
        </div>

        {produitsFiltres.length === 0 ? (
          <p style={{ textAlign: "center" }}>Aucun produit trouvé.</p>
        ) : (
          <Slider {...settings}>
            {produitsFiltres.map((p) => {
              const isFav = favs.some((f) => f._id === p._id);
              return (
                <div key={p._id} className="voiture-slide">
                  <div className="voiture-card">
                    <img src={p.imageUrl} alt={p.name} className="voiture-img" />
                    <h3 className="voiture-marque">{p.name}</h3>

                    <p className="voiture-info">
                      <strong>Prix&nbsp;:</strong> {p.price} €
                    </p>
                    <p className="voiture-info">
                      <strong>Catégorie&nbsp;:</strong> {p.category}
                    </p>
                    <p className="voiture-info">
                      <strong>Stock&nbsp;:</strong> {p.stock}
                    </p>

                    <div className="voiture-actions">
                      <Link to={`/annonce/${p._id}`} className="voiture-btn">
                        Voir détails
                      </Link>

                      {isLoggedIn && (
                        <button
                          className="fav-btn"
                          onClick={() => {
                            if (isFav) {
                              removeFav(p._id);
                            } else {
                              addFav(p);
                            }
                            setFavs(getFavs());
                          }}
                          title={
                            isFav ? "Retirer des favoris" : "Ajouter aux favoris"
                          }
                        >
                          {isFav ? <FaHeart color="#ff6b00" /> : <FaRegHeart />}
                        </button>
                      )}

                      <Link to={`/message/${p._id}`} className="voiture-btn contact-btn">
                        <FaEnvelope style={{ marginRight: 4 }} /> Contacter
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        )}
      </div>
    </div>
  );
}
