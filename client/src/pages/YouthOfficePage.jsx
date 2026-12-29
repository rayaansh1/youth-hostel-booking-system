import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/motion/Reveal';
import TiltCard from '../components/motion/TiltCard';
import { WHATSAPP_NUMBER, PHONES } from '../data/rooms';
import officeImg from '../assets/images/office.jpeg';

const ROLE = [
  { icon: '🎯', t: 'Youth empowerment', s: 'Takes the lead in programmes that help young people learn, grow and take part in nation-building.' },
  { icon: '🏛️', t: 'Government for youth', s: 'The District Youth Officer is the Ministry of Youth Affairs & Sports’ officer for youth matters in Agra district.' },
  { icon: '🏨', t: 'Youth Hostel Agra', s: 'The same officer is the in-charge of Youth Hostel Agra, so every stay is looked after by the office directly.' },
  { icon: '🇮🇳', t: 'Service to the country', s: 'Works actively for the youth of Agra and for the country, with the aim of giving every young person a chance.' },
];

export default function YouthOfficePage() {
  return (
    <div className="v2">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Ministry of Youth Affairs &amp; Sports</span>
          <h1>Office of the District Youth Officer, Agra</h1>
          <p className="lead" style={{ maxWidth: 640 }}>The government office that serves the youth of Agra district and runs Youth Hostel Agra.</p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container host__grid">
          <Reveal className="host__photo-wrap">
            <TiltCard className="host__photo" max={4}>
              <img src={officeImg} alt="Dr. Shravan Kumar Sehgal, District Youth Officer, Agra" />
              <span className="host__shade" />
              <span className="host__caption">
                <small>District Youth Officer, Agra</small>
                <b>Dr. Shravan Kumar Sehgal</b>
                <em>In-charge, Youth Hostel Agra</em>
              </span>
            </TiltCard>
            <span className="host__orb" aria-hidden="true" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">In office since 26 August 2023</span>
            <h2 className="title">Working for the <em>youth</em> of Agra</h2>
            <p className="prose" style={{ marginTop: 16 }}>
              Dr. Shravan Kumar Sehgal took charge as District Youth Officer, Agra, on <b>26 August 2023</b>. Since then he has been taking the initiative to empower young people, and he is actively engaged in the cause of the youth and of the country.
            </p>
            <p className="prose" style={{ marginTop: 14 }}>
              He is also the in-charge of Youth Hostel Agra. This means the hostel is run under his direct guidance, with a focus on safe, affordable and welcoming stays for students and young travellers.
            </p>
            <div className="host__cta" style={{ marginTop: 26 }}>
              <a className="btn btn-wa" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">💬 WhatsApp the office</a>
              <Link to="/contact" className="btn btn-outline">Contact the office</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">The role</span>
            <h2 className="title">What the <em>District Youth Officer</em> does</h2>
          </Reveal>
          <div className="facility-grid">
            {ROLE.map((r, i) => (
              <Reveal key={r.t} delay={i * 0.06}>
                <div className="facility" style={{ alignItems: 'flex-start', height: '100%' }}>
                  <span className="facility__icon" aria-hidden="true">{r.icon}</span>
                  <div><strong>{r.t}</strong><small>{r.s}</small></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 640 }}>
          <Reveal>
            <h2 className="title">Visit or call the <em>office</em></h2>
            <p className="lead" style={{ margin: '14px 0 24px' }}>For youth-related queries, group visits or hostel bookings, reach the office on either number.</p>
            <div className="host__cta" style={{ justifyContent: 'center' }}>
              {PHONES.map((p) => <a key={p.tel} className="btn btn-outline" href={`tel:${p.tel}`}>📞 {p.display}</a>)}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
