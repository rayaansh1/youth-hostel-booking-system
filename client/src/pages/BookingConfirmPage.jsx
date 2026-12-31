import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../data/rooms';

export default function BookingConfirmPage() {
  const loc = useLocation();
  const whatsappURL = loc.state?.whatsappURL || `https://wa.me/${WHATSAPP_NUMBER}`;
  return (
    <div className="v2" style={{ minHeight: '100vh', padding: 'calc(var(--nav-h) + 56px) 20px 90px', background: 'var(--bg-soft)' }}>
      <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', background: '#fff', border: '1px solid var(--line)', borderRadius: 24, padding: '48px 28px', boxShadow: 'var(--shadow-2)' }}>
        <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px', fontSize: 36 }} aria-hidden="true">✓</div>
        <h1 style={{ font: '800 clamp(1.9rem, 5vw, 2.4rem) var(--display)', color: 'var(--navy)', marginBottom: 12 }}>Thank you!</h1>
        <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.6, marginBottom: 28 }}>
          Once your WhatsApp message reaches the Youth Hostel Agra office, they will reply to you there shortly. If you did not press Send in WhatsApp, tap “Open WhatsApp” below to send it.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">Back to home</Link>
          <a href={whatsappURL} target="_blank" rel="noreferrer" className="btn btn-wa">💬 Open WhatsApp</a>
        </div>
      </div>
    </div>
  );
}
