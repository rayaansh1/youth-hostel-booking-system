import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
const RoomsPage = lazy(() => import('./pages/RoomsPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const BookingConfirmPage = lazy(() => import('./pages/BookingConfirmPage'));
const GalleryPage = lazy(() => import('./pages/GalleryContact').then((m) => ({ default: m.GalleryPage })));
const ContactPage = lazy(() => import('./pages/GalleryContact').then((m) => ({ default: m.ContactPage })));
const OfficePage = lazy(() => import('./pages/OfficePage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'));
const AvailabilityPage = lazy(() => import('./pages/AvailabilityPage'));
const LoginPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.RegisterPage })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
import MobileCTA from './components/MobileCTA';
import useReveal from './hooks/useReveal';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Reveal() {
  useReveal();
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Reveal />
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/book/:roomId" element={<BookingPage />} />
          <Route path="/booking-confirm" element={<BookingConfirmPage />} />
          <Route path="/office" element={<OfficePage />} />
          <Route path="/youth-office" element={<Navigate to="/office" replace />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/:placeId" element={<ExplorePage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/availability" element={<AvailabilityPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileCTA />
    </Router>
  );
}
