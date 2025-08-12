import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './pages/ProtectedRoute';

import Accueil from './pages/Accueil';
import Inscription from './pages/Inscription';
import AnnonceDetail from './pages/AnnonceDetail';
import Voitures from './pages/Voitures';
import Vendre from './pages/Vendre';
import Contact from './pages/Contact';
import Login from './pages/Login';
import DashboardAdmin from './pages/DashboardAdmin';
import Favoris from './pages/Favoris';
import MessageVendeur from './pages/MessageVendeur';

import AdminLayout from "./components/AdminLayout";
import Clients from "./pages/admin/Clients";
import Produits from "./pages/admin/Produits";
function AppContent() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      {/* Layout public */}
      {!isAdmin && <Navbar />}

      <Routes>
        {/* ===== Routes publiques / client ===== */}
        <Route path="/" element={<Accueil />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Inscription />} />
        <Route path="/dashboardadmin" element={<DashboardAdmin />} />

        <Route
          path="/voitures"
          element={<Voitures />}
        />
        <Route
          path="/vendre"
          element={<ProtectedRoute><Vendre /></ProtectedRoute>}
        />
        <Route
          path="/favoris"
          element={<ProtectedRoute><Favoris /></ProtectedRoute>}
        />
        <Route
          path="/annonce/:id"
          element={<ProtectedRoute><AnnonceDetail /></ProtectedRoute>}
        />
        <Route
          path="/message/:id"
          element={<ProtectedRoute><MessageVendeur /></ProtectedRoute>}
        />

        {/* ===== Routes admin (sans Navbar/Footer) ===== */}
        <Route
          path="/admin"
          element={
              <AdminLayout />
          }
        >
          <Route path="clients" element={ <Clients />} />
          <Route path="produits" element={<Produits />} />
        </Route>
      </Routes>

      {!isAdmin && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
