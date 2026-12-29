import React from 'react';
import { Link } from 'react-router-dom';
import { PHONES, EMAIL, ADDRESS, SOCIAL } from '../data/rooms';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="brand" aria-label="Youth Hostel Agra, home">
              <span className="brand__mark" aria-hidden="true">YH</span>
              <span>
                <span className="brand__name">Youth Hostel Agra</span>
                <span className="brand__sub">Est. 1956</span>
              </span>
            </Link>
            <p>
              Ministry of Youth Affairs &amp; Sports, Government of India.<br />
              <span lang="hi">युवा कार्यक्रम एवं खेल मंत्रालय</span>
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/rooms">Rooms &amp; Spaces</Link></li>
              <li><Link to="/explore">Explore Agra</Link></li>
              <li><Link to="/youth-office">Youth Office</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>📍 {ADDRESS}</li>
              {PHONES.map((p) => <li key={p.tel}>📞 <a href={`tel:${p.tel}`}>{p.display}</a></li>)}
              <li>✉️ <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li>⏰ Open 24 hours</li>
            </ul>
          </div>

          <div>
            <h4>Follow us</h4>
            <div className="social">
              {SOCIAL.map((s) => (
                <a key={s.id} href={s.href} target="_blank" rel="noreferrer">{s.label} <span style={{ opacity: 0.7 }}>{s.handle}</span></a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bar">
          <span>© {new Date().getFullYear()} Youth Hostel Agra. All rights reserved.</span>
          <span>Tariff is subject to revision without prior notice.</span>
        </div>
      </div>
    </footer>
  );
}
