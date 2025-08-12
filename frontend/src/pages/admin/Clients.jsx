import { useEffect, useMemo, useState } from "react";

const API = "http://localhost:5000";

const authHeaders = () => {
  const token = localStorage.getItem("authToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export default function Clients() {
  const [data, setData] = useState([]);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ nom: "", email: "", mot_de_passe: "" });

  const [selectedUser, setSelectedUser] = useState(null); 

  const fetchClients = () => {
    setLoading(true);
    const url = new URL(`${API}/api/admin/clients`);
    url.searchParams.set("page", page);
    url.searchParams.set("limit", limit);
    if (q) url.searchParams.set("search", q);

    fetch(url, { headers: { "Content-Type": "application/json", ...authHeaders() } })
      .then(r => r.json())
      .then(res => setData(res))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchClients(); /* eslint-disable-next-line */ }, [page, q]);

  const startEdit = (row) => {
    setEditing(row);
    setForm({ nom: row.nom || "", email: row.email || "", mot_de_passe: "" });
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm({ nom: "", email: "", mot_de_passe: "" });
  };

  const save = async (e) => {
    e.preventDefault();
    const isEdit = editing && editing._id;
    const method = isEdit ? "PUT" : "POST";
    const url = isEdit
      ? `${API}/api/admin/clients/${editing._id}`
      : `${API}/api/admin/clients`;
    const body = JSON.stringify(form);

    const r = await fetch(url, { method, headers: { "Content-Type":"application/json", ...authHeaders() }, body });
    if (!r.ok) {
      const errData = await r.json().catch(() => ({}));
      alert(errData.message || "Erreur");
      return;
    }
    cancelEdit();
    fetchClients();
  };

  const remove = async (id) => {
    if (!window.confirm("Supprimer ce client ?")) return;
    const r = await fetch(`${API}/api/admin/clients/${id}`, { method: "DELETE", headers: authHeaders() });
    if (r.status === 204) fetchClients(); else alert("Erreur suppression");
  };

  const items = data.items || [];
  const pages = data.pages || 1;
  const filtered = useMemo(() => items, [items]);

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Clients</h2>
        <div className="actions">
          <input
            className="search"
            placeholder="Rechercher…"
            value={q}
            onChange={e=>setQ(e.target.value)}
          />
          <button
            className="cta"
            onClick={() => {
              setEditing({});
              setForm({ nom: "", email: "", mot_de_passe: "" });
            }}
          >
            + Nouveau
          </button>
        </div>
      </div>

      {/* Tableau */}
      <div className="table-wrap">
        <table className="stylish-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Messages</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" className="center">Chargement…</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan="5" className="center">Aucun client</td></tr>
            ) : filtered.map(u => (
              <tr key={u._id}>
                <td>{u.nom || "—"}</td>
                <td>{u.email}</td>
                <td>{u.role || "client"}</td>
                <td>
                  <button onClick={() => setSelectedUser(u)}>Voir messages ({u.messages?.length || 0})</button>
                </td>
                <td className="row-actions">
                  <button onClick={()=>startEdit(u)}>Éditer</button>
                  <button className="danger" onClick={()=>remove(u._id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pager">
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
        <span>Page {page} / {pages}</span>
        <button disabled={page>=pages} onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>

      {editing !== null && (
        <div className="modal-backdrop" onClick={cancelEdit}>
          <div className="modal-card" onClick={e=>e.stopPropagation()}>
            <h3>{editing && editing._id ? "Modifier client" : "Nouveau client"}</h3>
            <form onSubmit={save} className="form-grid">
              <label>Nom
                <input
                  value={form.nom}
                  onChange={e=>setForm({...form, nom:e.target.value})}
                  required
                />
              </label>
              <label>Email
                <input
                  type="email"
                  value={form.email}
                  onChange={e=>setForm({...form, email:e.target.value})}
                  required
                />
              </label>
              <label>Mot de passe
                <input
                  type="password"
                  value={form.mot_de_passe}
                  onChange={e=>setForm({...form, mot_de_passe:e.target.value})}
                  placeholder= "••••••••"
                />
              </label>
              <div className="modal-actions">
                <button type="button" onClick={cancelEdit}>Annuler</button>
                <button className="cta" type="submit">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedUser && (
        <div className="modal-backdrop" onClick={() => setSelectedUser(null)}>
          <div className="modal-card" onClick={e=>e.stopPropagation()}>
            <h3>Messages de {selectedUser.nom}</h3>
            {selectedUser.messages?.length > 0 ? (
              <ul>
                {selectedUser.messages.map((m) => (
                  <li key={m._id}>
                    <p><strong>Texte :</strong> {m.texte}</p>
                    <p><strong>Statut :</strong> {m.statut}</p>
              
                    <hr/>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Aucun message</p>
            )}
            <div className="modal-actions">
              <button onClick={() => setSelectedUser(null)}>Fermer</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
