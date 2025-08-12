import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./AnnonceDetail.css";
import PayPalButton from "../components/PayPalButton";

function AnnonceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prod, setProd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPayPal, setShowPayPal] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/products/${id}`, { withCredentials: true })
      .then((r) => setProd(r.data))
      .catch(() => navigate("/voitures"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <p style={{ textAlign: "center" }}>Chargement…</p>;
  if (!prod) return null;

  return (
    <div className="detail-container">
      <img src={prod.imageUrl} alt={prod.name} className="detail-img" />
      <div className="detail-info">
        <h1>{prod.name}</h1>
        <p className="detail-price">{prod.price} €</p>
        <p>
          <strong>Catégorie :</strong> {prod.category}
        </p>
        <p>
          <strong>Stock :</strong> {prod.stock}
        </p>
        <p className="detail-desc">{prod.description}</p>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button onClick={() => navigate(-1)} className="detail-btn">
            ← Retour
          </button>

          <Link to={`/message/${prod._id}`} className="detail-btn">
            Contacter le vendeur
          </Link>

          <button
            className="detail-btn"
            onClick={() => setShowPayPal((v) => !v)}
            style={{ background: "#0070ba" }}
            title="Acheter via PayPal"
          >
            {showPayPal ? "Masquer PayPal" : "Acheter"}
          </button>
        </div>

        {showPayPal && (
          <div style={{ marginTop: "1rem" }}>
            
            <PayPalButton totalPrice={Number(prod.price) || 0} />
          </div>
        )}
      </div>
    </div>
  );
}

export default AnnonceDetail;
