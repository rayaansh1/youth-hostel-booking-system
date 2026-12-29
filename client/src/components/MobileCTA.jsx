import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../data/rooms';

const HIDDEN_ON = ['/book', '/booking-confirm', '/admin', '/login', '/register'];

// Always-reachable Book / WhatsApp bar on phones (like OTA apps).
export default function MobileCTA() {
  const { pathname } = useLocation();
  const hidden = HIDDEN_ON.some((p) => pathname.startsWith(p));

  useEffect(() => {
    document.body.classList.toggle('has-mobile-cta', !hidden);
    return () => document.body.classList.remove('has-mobile-cta');
  }, [hidden]);

  if (hidden) return null;
  return (
    <div className="mobile-cta">
      <Link to="/rooms" className="btn btn-primary">Book now</Link>
      <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="btn btn-wa">WhatsApp</a>
    </div>
  );
}
