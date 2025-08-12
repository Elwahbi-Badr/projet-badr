import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./admin.css";

export default function AdminLayout() {
  const navigate = useNavigate();
  const logout = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Logout failed');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.clear();
      navigate('/login');
      window.location.reload();
    }
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="brand">Admin</div>
        <nav>
          <NavLink to="/admin/clients" className="nav-item">Clients</NavLink>
          <NavLink to="/admin/produits" className="nav-item">Produits</NavLink>
        </nav>
        <button className="logout-btn" onClick={logout}>Se déconnecter</button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h1>Tableau de bord</h1>
          <p>Gérez les clients et les voitures avec style </p>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
