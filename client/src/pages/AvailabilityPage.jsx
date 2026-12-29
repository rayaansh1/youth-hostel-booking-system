import React from 'react';
import { Link } from 'react-router-dom';
import { PHONES, WHATSAPP_NUMBER } from '../data/rooms';

export default function AvailabilityPage() {
  return (
    <div className="v2" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Availability</span>
          <h1>Room Availability</h1>
          <p className="lead" style={{ maxWidth: 620 }}>Availability is confirmed by the hostel office for the dates you request.</p>
        </div>
      </header>

      <section className="section section--alt" style={{ paddingTop: 56 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="panel" style={{ padding: 'clamp(20px, 4vw, 36px)' }}>
            <div className="notice">
              We do not show a live calendar, because rooms and dormitories are managed by the hostel office. Send us your dates and we will confirm what is free.
            </div>
            <h2>How to check your dates</h2>
            <ol style={{ display: 'grid', gap: 12, marginBottom: 28, color: 'var(--text)' }}>
              <li style={{ display: 'flex', gap: 12 }}><span className="tag">1</span><span>Choose a room, dormitory or venue and send a booking request with your dates.</span></li>
              <li style={{ display: 'flex', gap: 12 }}><span className="tag">2</span><span>The hostel office checks availability for those dates.</span></li>
              <li style={{ display: 'flex', gap: 12 }}><span className="tag">3</span><span>You receive a confirmation from the office by phone or WhatsApp.</span></li>
            </ol>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
              <Link to="/rooms" className="btn btn-primary btn-lg">Request a booking</Link>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg">WhatsApp the office</a>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {PHONES.map(ph => (
                <a key={ph.tel} href={`tel:${ph.tel}`} className="btn btn-outline">📞 {ph.display}</a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
