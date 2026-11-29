import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import LandingLayout from './pages/landing/LandingLayout';
import LandingHome from './pages/landing/LandingHome';
import LandingAbout from './pages/landing/LandingAbout';
import LandingServices from './pages/landing/LandingServices';
import LandingContact from './pages/landing/LandingContact';
import PublicOrderTracking from './pages/landing/PublicOrderTracking';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Equipments from './pages/Equipments';
import Estimates from './pages/Estimates';
import Profile from './pages/Profile';
import AdminUsers from './pages/AdminUsers';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Landing Website Routes */}
          <Route path="/" element={<LandingLayout />}>
            <Route index element={<LandingHome />} />
            <Route path="about" element={<LandingAbout />} />
            <Route path="services" element={<LandingServices />} />
            <Route path="contact" element={<LandingContact />} />
            <Route path="tracking" element={<PublicOrderTracking />} />
            <Route path="tracking/:token" element={<PublicOrderTracking />} />
            <Route path="public/orders/:token" element={<PublicOrderTracking />} />
          </Route>

          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Internal Management App Routes */}
          <Route element={<Layout />}>
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/equipments" element={<Equipments />} />
            <Route path="/estimates" element={<Estimates />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
