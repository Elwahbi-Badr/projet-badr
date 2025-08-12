import { useEffect, useState } from "react";
import { getFavs, removeFav } from "./favStorage";
import { Link } from "react-router-dom";
import "./Favoris.css";            

export default function Favoris() {
  const [favs, setFavs] = useState(getFavs());

  useEffect(() => {
    const onStorage = () => setFavs(getFavs());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (!favs.length)
    return <p style={{textAlign:"center",marginTop:"4rem"}}>Aucun favori pour le moment.</p>;

  return (
    <div className="voitures-bg">
      <div className="voitures-card">
        <h1 className="voitures-title">Mes favoris</h1>

        {favs.map(p => (
          <div key={p._id} className="fav-line" style={{color:"white"}}>
            <img src={p.imageUrl} alt={p.name} height="70" />
            <span style={{flex:1,marginLeft:14, color:"white"}} >{p.name}</span>
            <span style={{marginRight:14, color:"white"}}>{p.price} €</span>

            <button
              className="fav-btn"
              onClick={() => {
                removeFav(p._id);
                setFavs(getFavs());
              }}
              title="Retirer"  style={{color:"white"}}
            >✕</button>

            <Link to={`/annonce/${p._id}`} style={{color:"white"}} className="voiture-btn">
              Détails
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
