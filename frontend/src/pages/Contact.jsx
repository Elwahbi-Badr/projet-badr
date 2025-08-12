import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaBehance, FaYoutube } from 'react-icons/fa';
import './Contact.css';

function Contact() {
  return (
    <div className="container-fluid contact2-container">
      <div className="row gx-0">
        <div className="col-lg-4">
          <div className="contact2-left h-100 d-flex flex-column justify-content-center">
            <h1 className="contact2-title">Contactez-nous</h1>
            <p className="contact2-desc">
              Vous recherchez une <a href="#">agence digitale</a> qui <a href="#">construit avec vous</a> votre projet et qui s'adapte à tous les supports de communication ?<br />
              <br />Nous sommes à votre écoute !
            </p>
            <div className="contact2-socials mb-4">
              {[FaFacebookF, FaInstagram, FaLinkedinIn, FaBehance, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="me-3">
                  <Icon size={20} />
                </a>
              ))}
            </div>
            <div className="contact2-info">
              <p className="mb-3"><strong>Adresse</strong><br />
                Osmova<br />07 67 66 29 76<br />10 Parc club du millionnaire<br />1025 Rue Henri Becquerel Box 95<br />34000 Montpellier
              </p>
              <p><strong>Informations pratiques</strong><br />contact@osmova.com</p>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="contact2-right h-100 d-flex align-items-center justify-content-center">
            <form className="contact2-form w-100" onSubmit={e => e.preventDefault()}>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <input type="text" className="form-control" placeholder="Nom*" required />
                </div>
                <div className="col-md-6">
                  <input type="email" className="form-control" placeholder="Email*" required />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <input type="text" className="form-control" placeholder="Téléphone*" required />
                </div>
                <div className="col-md-6">
                  <input type="text" className="form-control" placeholder="Nom de la société" />
                </div>
              </div>

              <div className="mb-3">
                <select className="form-select" required>
                  <option>Demande d'informations</option>
                  <option>Support</option>
                  <option>Autre</option>
                </select>
              </div>

              <div className="mb-3">
                <textarea className="form-control" placeholder="Votre message" rows={4}></textarea>
              </div>

              <div className="text-end">
                <button type="submit" className="btn contact2-btn">Envoyer</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
