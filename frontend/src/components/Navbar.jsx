import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const authenticated = Boolean(localStorage.getItem('token'));

  const handleLogout = async () => {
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
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>      
      <div className="nav-container">
        <NavLink to="/" className="navbar-brand">
          <img src="/images/car-logo.jpg" alt="Logo" className="logo" />
          <span className="brand-text">AutoPeer</span>
        </NavLink>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        <ul className={`nav-links ${open ? 'open' : ''}`}>  
          {['Accueil','voitures','Vendre','Favoris','Contact'].map((label, i) => (
            <li key={i}>
              <NavLink
                to={label === 'Accueil' ? '/' : `/${label.toLowerCase()}`}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          {authenticated ? (
            <button className="btn-logout" onClick={handleLogout}>
              Se déconnecter
            </button>
          ) : (
            <NavLink to="/login" className="btn-login">
              <FaUser className="user-icon" /> Se connecter
            </NavLink>
          )}
        </div>
      </div>
      {open && <div className="menu-overlay" onClick={() => setOpen(false)} />}
    </nav>
  );
}

export default Navbar;