import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src="/images/car-logo.jpg" alt="AutoPeer Logo" className="footer-logo" />
          <span className="footer-brand-text">AutoPeer</span>
        </div>
        <ul className="footer-links">
          {['Accueil', 'voitures', 'Vendre', 'Favoris', 'Contact'].map((label, i) => (
            <li key={i}>
              <NavLink to={label === 'Accueil' ? '/' : `/${label.toLowerCase()}`} className="footer-link">
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="footer-social">
          <a href="#" className="social-icon"><FaFacebookF /></a>
          <a href="#" className="social-icon"><FaTwitter /></a>
          <a href="#" className="social-icon"><FaInstagram /></a>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} AutoPeer. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

export default Footer;  