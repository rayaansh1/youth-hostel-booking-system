import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/motion/Reveal';
import TiltCard from '../components/motion/TiltCard';
import { WHATSAPP_NUMBER, PHONES } from '../data/rooms';
import officeImg from '../assets/images/office.jpeg';

const ROLE = [
  { icon: '🎯', t: 'Youth empowerment', s: 'Leads initiatives that help young people build skills, confidence and a spirit of service.' },
  { icon: '🏅', t: 'Sports and fitness', s: 'Encourages young people to take part in sport, yoga and an active, healthy lifestyle.' },
  { icon: '🎓', t: 'Learning and leadership', s: 'Supports students and youth groups with guidance, a resource centre and spaces for learning.' },
  { icon: '🤝', t: 'Community and nation-building', s: 'Works actively for the youth of Agra and for the country, so that every young person has an opportunity to grow.' },
  { icon: '🏛️', t: 'Government representation', s: 'Represents the Ministry of Youth Affairs & Sports for youth matters in Agra district.' },
  { icon: '🏨', t: 'Youth Hostel Agra', s: 'As in-charge of the hostel, oversees its operations and the quality of every guest’s stay.' },
];

export default function OfficePage() {
  return (
    <div className="v2">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Ministry of Youth Affairs &amp; Sports</span>
          <h1>Office of the District Youth Officer, Agra</h1>
          <p className="lead" style={{ maxWidth: 640 }}>The government office serving the youth of Agra district and administering Youth Hostel Agra.</p>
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
              Dr. Shravan Kumar Sehgal assumed charge as District Youth Officer, Agra, on <b>26 August 2023</b>. Since taking office, he has led initiatives to empower young people and remains actively engaged in youth development and in service to the nation.
            </p>
            <p className="prose" style={{ marginTop: 14 }}>
              His work centres on giving the youth of Agra the platform, guidance and facilities they need to learn, take part and lead, whether through sport, skills, community service or simply a safe place to stay while they travel and study.
            </p>
            <p className="prose" style={{ marginTop: 14 }}>
              He is also the in-charge of Youth Hostel Agra, where he oversees day-to-day operations with a focus on safe, affordable and welcoming accommodation for students and young travellers. Under his charge the hostel offers student dormitory beds from just ₹200 a night, a Resource Centre for students, and halls for youth gatherings and events.
            </p>
            <p className="prose" style={{ marginTop: 14 }}>
              Students, youth groups and institutions are welcome to contact the office for guidance and for use of the hostel&rsquo;s facilities.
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
            <span className="eyebrow">Contribution to youth</span>
            <h2 className="title">Focus of the <em>office</em></h2>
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
