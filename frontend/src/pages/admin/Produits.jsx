import { useEffect, useState } from "react";

const API = "http://localhost:5000";
const authHeaders = () => {
  const t = localStorage.getItem("authToken");
  return t ? { Authorization: `Bearer ${t}` } : {};
};

const empty = {
  name: "",
  price: "",
  imageUrl: "",
  description: "",
  category: "",
  stock: 0,
  year: ""
};

export default function Produits() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // null = fermé, {} = nouveau, {_id:...} = edit
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = () => {
    setLoading(true);
    // 🔁 LIRE depuis /products (même source que le POST)
    fetch(`${API}/products`, { headers: authHeaders() })
      .then(r => r.json())
      .then(res => {
        const arr = Array.isArray(res) ? res : (res.items || []);
        setItems(arr);
      })
      .finally(()=>setLoading(false));
  };

  useEffect(()=>{ load(); },[]);

  const filtered = items.filter(p => {
    const text = `${p.name || p.title || ""} ${p.description || ""}`.toLowerCase();
    const hit = text.includes(q.toLowerCase());
    const cat = category === "all" || (p.category || "").toLowerCase() === category.toLowerCase();
    return hit && cat;
  });

  const cats = ["all", ...Array.from(new Set(items.map(i => i.category).filter(Boolean)))];

  const startNew = () => { setEditing({}); setForm(empty); }; // {} pour ouvrir le modal
  const startEdit = (p) => { setEditing(p); setForm({ ...empty, ...p }); };
  const cancel = () => { setEditing(null); setForm(empty); };

  const save = async (e) => {
    e.preventDefault();
    const isEdit = editing && editing._id;

    // Nettoyage: enlève les champs vides pour éviter des validations inutiles
    const payload = { ...form };
    Object.keys(payload).forEach(k => {
      if (payload[k] === "" || payload[k] === null) delete payload[k];
    });

    // Création -> POST sur /products ; Édition -> PUT sur /api/admin/products/:id
    const url = isEdit
      ? `${API}/api/admin/products/${editing._id}`
      : `${API}/products`;
    const method = isEdit ? "PUT" : "POST";

    const r = await fetch(url, {
      method,
      headers: { "Content-Type":"application/json", ...authHeaders() },
      body: JSON.stringify(payload)
    });

    if (!r.ok) {
      const err = await r.json().catch(()=>({}));
      alert(err.message || "Erreur");
      return;
    }
    cancel();
    load();
  };

  const remove = async (id) => {
    if (!window.confirm("Supprimer ce produit ?")) return;
    const r = await fetch(`${API}/api/admin/products/${id}`, {
      method:"DELETE",
      headers: authHeaders()
    });
    if (r.status === 204) load(); else {
      const err = await r.json().catch(()=>({}));
      alert(err.message || "Erreur suppression");
    }
  };

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Produits (voitures)</h2>
        <div className="actions">
          <input
            className="search"
            placeholder="Rechercher…"
            value={q}
            onChange={e=>setQ(e.target.value)}
          />
          <select className="select" value={category} onChange={e=>setCategory(e.target.value)}>
            {cats.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="cta" onClick={startNew}>+ Nouveau</button>
        </div>
      </div>

      <div className="cards-grid">
        {loading ? <p className="center">Chargement…</p> :
          filtered.length === 0 ? <p className="center">Aucun produit.</p> :
          filtered.map(p => (
            <article className="product-card" key={p._id}>
              {(p.imageUrl || p.poster) && (
                <img src={p.imageUrl || p.poster} alt={p.name || p.title || "Produit"} />
              )}
              <div className="pc-body">
                <h3>
                  {(p.name || p.title) ?? "Sans nom"}{" "}
                  <span className="year">{p.year || ""}</span>
                </h3>
                <p className="genre-tag">{p.category || "—"}</p>
                <p className="synopsis">{(p.description || "").slice(0,120)}{(p.description||"").length>120?"…":""}</p>
                <div className="pc-actions">
                  <button onClick={()=>startEdit(p)}>Éditer</button>
                  <button className="danger" onClick={()=>remove(p._id)}>Supprimer</button>
                </div>
              </div>
            </article>
          ))
        }
      </div>

      {editing !== null && (
        <div className="modal-backdrop" onClick={cancel}>
          <div className="modal-card" onClick={e=>e.stopPropagation()}>
            <h3>{editing && editing._id ? "Modifier produit" : "Nouveau produit"}</h3>

            <form onSubmit={save} className="form-grid">
              <label>Nom
                <input
                  value={form.name}
                  onChange={e=>setForm({...form, name:e.target.value})}
                  required={!editing || !editing._id}
                />
              </label>
              <label>Prix
                <input
                  type="number" step="0.01"
                  value={form.price}
                  onChange={e=>setForm({...form, price:e.target.value})}
                  required={!editing || !editing._id}
                />
              </label>
              <label>Image URL
                <input
                  value={form.imageUrl}
                  onChange={e=>setForm({...form, imageUrl:e.target.value})}
                  required={!editing || !editing._id}
                />
              </label>
              <label>Catégorie
                <input
                  value={form.category}
                  onChange={e=>setForm({...form, category:e.target.value})}
                />
              </label>
              <label>Stock
                <input
                  type="number"
                  value={form.stock}
                  onChange={e=>setForm({...form, stock:Number(e.target.value)})}
                />
              </label>
              <label>Année
                <input
                  type="number"
                  value={form.year}
                  onChange={e=>setForm({...form, year:e.target.value})}
                />
              </label>
              <label>Description
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={e=>setForm({...form, description:e.target.value})}
                />
              </label>

              <div className="modal-actions">
                <button type="button" onClick={cancel}>Annuler</button>
                <button className="cta" type="submit">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
