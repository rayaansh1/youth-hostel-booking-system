import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import RoomCard from '../components/RoomCard';
import { PRODUCTS, WHATSAPP_NUMBER, PHONE_DISPLAY } from '../data/rooms';

import exploreTajMahal from '../assets/images/explore_taj_mahal.jpeg';
import exploreAgraFort from '../assets/images/explore_agra_fort.jpg';
import exploreFatehpur from '../assets/images/explore_fatehpur_sikri.jpg';
import exploreItmad from '../assets/images/explore_itmad_ul_daula.jpg';
import exploreSikandra from '../assets/images/explore_sikandra.jpg';
import exploreMehtab from '../assets/images/explore_mehtab_bagh.jpg';
import exploreSaheed from '../assets/images/explore_saheed_park.jpg';
import slide1 from '../assets/images/slide1.jpeg';
import slide2 from '../assets/images/slide2.jpeg';
import slide3 from '../assets/images/slide3.jpeg';
import receptionImg from '../assets/images/reception1.jpeg';

const SLIDES = [
  { img: slide1, sub: 'Affordable, safe, government approved accommodation.' },
  { img: slide2, sub: 'Your gateway to the Taj Mahal and Agra\'s UNESCO heritage sites.' },
  { img: slide3, sub: 'Premium comfort at budget prices, since 1956.' },
];

const TRUST = [
  { icon: '🏛️', title: 'Govt. approved', text: 'Ministry of Youth Affairs & Sports · Est. 1956' },
  { icon: '🔒', title: '24/7 security', text: 'CCTV surveillance across the premises' },
  { icon: '📶', title: 'Free WiFi', text: 'High-speed, throughout the hostel' },
  { icon: '🚗', title: 'Secure parking', text: 'Space for 50+ vehicles, CCTV covered' },
];

const FACILITIES = [
  { icon: '🛏️', name: 'Dormitory', stat: '₹200/night', desc: 'Budget-friendly shared beds' },
  { icon: '🏛️', name: 'Conference Hall', stat: '₹3,500 / 3 hrs', desc: 'Meetings & seminars' },
  { icon: '🍽️', name: 'Dining Hall', stat: '₹300 / hr', desc: 'Hygienic canteen' },
  { icon: '📚', name: 'Study Room', stat: 'Free', desc: 'Quiet study space' },
  { icon: '🛁', name: 'Hot Water', stat: 'Select rooms', desc: 'Geyser in select rooms' },
  { icon: '🛎️', name: 'Reception', stat: 'Check-in & out', desc: 'Friendly help desk' },
];

const EXPLORE = [
  { id: 'taj-mahal', name: 'Taj Mahal', dist: '3 km', desc: 'The world-renowned monument of eternal love', img: exploreTajMahal },
  { id: 'agra-fort', name: 'Agra Fort', dist: '2.5 km', desc: 'A mighty UNESCO World Heritage fortress', img: exploreAgraFort },
  { id: 'itmad-ul-daula', name: 'Itmad-ul-Daula', dist: '4 km', desc: 'The "Baby Taj", an exquisite white marble tomb', img: exploreItmad },
  { id: 'mehtab-bagh', name: 'Mehtab Bagh', dist: 'Near Taj', desc: 'The best sunset view of the Taj Mahal', img: exploreMehtab },
  { id: 'saheed-smarak-park', name: 'Saheed Smarak Park', dist: '2 km', desc: 'A serene memorial park in the heart of Agra', img: exploreSaheed },
  { id: 'sikandra', name: 'Sikandra', dist: '13 km', desc: "Emperor Akbar's grand mausoleum", img: exploreSikandra },
  { id: 'fatehpur-sikri', name: 'Fatehpur Sikri', dist: '40 km', desc: 'The abandoned Mughal capital, a UNESCO site', img: exploreFatehpur },
];

const HISTORY = `The Youth Hostel Movement was the brainchild of a German teacher, Richard Schirmann, who believed in the virtues of group excursions to study geography, history and the world of nature. During an excursion in 1909, a terrible storm raged through the night. While his young wards slept fitfully in the school premises, Richard lay awake toying with the idea of using school buildings during holidays. Thus the first youth hostel opened in 1912 in Altena, Germany. In 1956, Pt. Jawaharlal Nehru welcomed the growth of the Youth Hostel Movement in India, saying: "Apart from the obvious advantages of travel in various parts of the country, there is, I think, a basic significance in men and women doing so in the impressionable years of our lives." The International Youth Hostel Federation was inaugurated in 1932. At present there are 5,600 Youth Hostels in 56 countries covering all the continents.`;

const FAQ = [
  { q: 'Who can stay at the hostel?', a: 'The hostel is meant for YHA members, bonafide students and others connected with the YHA movement. The right of admission is reserved by the management.' },
  { q: 'How does booking work?', a: 'Choose your room and dates and send the request. It is saved with the hostel and sent to them on WhatsApp. Your booking is confirmed once the hostel replies.' },
  { q: 'What are the check-out time and late fees?', a: 'Check-out is at 10:00 AM. Late check-out charges may apply.' },
  { q: 'Can local residents stay overnight?', a: 'No. Irrespective of YHA membership or studentship, local persons are not allowed to stay overnight.' },
  { q: 'Can I book through a travel agent?', a: 'Booking through travel agents is prohibited. Please book directly with the hostel.' },
  { q: 'Is smoking or alcohol allowed?', a: 'No. Consumption of alcohol and smoking is strictly prohibited inside the premises.' },
  { q: 'Is there parking?', a: 'Yes. Secure parking inside the premises with CCTV surveillance 24×7.' },
  { q: 'Are the rates fixed?', a: 'Tariff is subject to revision without prior notice. The rate shown while booking is the current one.' },
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  // Only real, approved reviews from the API are ever shown on the home page.
  useEffect(() => {
    let alive = true;
    fetch('/api/reviews')
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => { if (alive && Array.isArray(d)) setReviews(d.filter((x) => x.rating >= 4).slice(0, 3)); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const stays = PRODUCTS.filter((p) => p.kind === 'stay');

  return (
    <div className="v2">
      {/* HERO */}
      <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-label="Welcome">
        {SLIDES.map((s, i) => (
          <div key={i} className={`hero__slide${i === slide ? ' is-active' : ''}`} aria-hidden={i !== slide}>
            <img src={s.img} alt="" fetchpriority={i === 0 ? 'high' : undefined} loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
        <div className="hero__shade" />
        <div className="container">
          <div className="hero__content">
            <span className="hero__pill">★ Government approved · Est. 1956</span>
            <h1>Youth Hostel Agra</h1>
            <p className="hero__sub">{SLIDES[slide].sub}</p>
            <div className="hero__actions">
              <Link to="/rooms" className="btn btn-gold">View rooms &amp; prices</Link>
              <a href="#explore" className="btn btn-ghost">Explore Agra</a>
            </div>
          </div>
        </div>
        <div className="hero__dots" role="tablist" aria-label="Slides">
          {SLIDES.map((_, i) => (
            <button key={i} className={`hero__dot${i === slide ? ' is-active' : ''}`} onClick={() => setSlide(i)} aria-label={`Show slide ${i + 1}`} aria-selected={i === slide} role="tab" />
          ))}
        </div>
      </section>

      {/* SEARCH */}
      <div className="search-wrap">
        <div className="container"><SearchBar /></div>
      </div>

      {/* TRUST */}
      <section className="trust" aria-label="Why stay with us">
        <div className="container trust__grid">
          {TRUST.map((t) => (
            <div key={t.title} className="trust__item">
              <span className="trust__icon" aria-hidden="true">{t.icon}</span>
              <div><strong>{t.title}</strong><span>{t.text}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* STAYS */}
      <section className="section" id="stays">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Stay with us</span>
            <h2 className="title">Rooms for every budget</h2>
            <p className="lead">From shared dormitory beds at student rates to air-conditioned Delux rooms. Book direct, no agents.</p>
          </div>
          <div className="grid grid--rooms">
            {stays.map((p) => <RoomCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/rooms" className="btn btn-ghost">See all rooms, venues &amp; dining →</Link>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What we offer</span>
            <h2 className="title">Everything you need, on site</h2>
          </div>
          <div className="facility-grid">
            {FACILITIES.map((f) => (
              <div key={f.name} className="facility reveal">
                <span className="facility__icon" aria-hidden="true">{f.icon}</span>
                <div><strong>{f.name}</strong><small>{f.desc}</small><em>{f.stat}</em></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE */}
      <section className="section" id="explore" style={{ scrollMarginTop: 'var(--nav-h)' }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Nearby attractions</span>
            <h2 className="title">Explore Agra</h2>
            <p className="lead">The Taj Mahal and Agra's best-loved landmarks are a short ride away.</p>
          </div>
          <div className="explore-scroll">
            {EXPLORE.map((p) => (
              <Link key={p.id} to={`/explore/${p.id}`} className="explore-card">
                <img src={p.img} alt={p.name} loading="lazy" />
                <div className="explore-card__shade" />
                <span className="badge">{p.dist}</span>
                <div className="explore-card__info"><h3>{p.name}</h3><p>{p.desc}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section section--alt">
        <div className="container split">
          <div className="about-img reveal"><img src={receptionImg} alt="Reception at Youth Hostel Agra" loading="lazy" /></div>
          <div className="reveal">
            <span className="eyebrow">Our story</span>
            <h2 className="title">A movement that began in 1912</h2>
            <p className={`prose${expanded ? '' : ' is-clamped'}`}>{HISTORY}</p>
            <button className="link-btn" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>{expanded ? 'Show less' : 'Read more'}</button>
          </div>
        </div>
      </section>

      {/* REVIEWS (real, approved only) */}
      {reviews.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Guest reviews</span>
              <h2 className="title">What guests say</h2>
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              {reviews.map((r) => (
                <figure key={r._id} className="quote">
                  <div className="quote__stars" aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}</div>
                  <blockquote><p>{r.comment}</p></blockquote>
                  <cite>{r.guestName}</cite>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Good to know</span>
            <h2 className="title">Frequently asked questions</h2>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section section--alt" id="location">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Find us</span>
            <h2 className="title">Right in the heart of Agra</h2>
            <div className="contact-list">
              <div><span aria-hidden="true">📍</span><span>MG Road, Agra, Uttar Pradesh</span></div>
              <div><span aria-hidden="true">📞</span><a href={`tel:+${WHATSAPP_NUMBER}`} style={{ textDecoration: 'none' }}>{PHONE_DISPLAY}</a></div>
              <div><span aria-hidden="true">✉️</span><a href="mailto:myh.agra@gmail.com" style={{ textDecoration: 'none' }}>myh.agra@gmail.com</a></div>
              <div><span aria-hidden="true">⏰</span><span>Open 24 hours</span></div>
            </div>
            <a className="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&query=Youth+Hostel+Agra" target="_blank" rel="noreferrer">Get directions →</a>
          </div>
          <iframe className="map-frame reveal" title="Map showing Youth Hostel Agra" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Youth+Hostel+Agra&output=embed" />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <h2>Ready to experience Agra?</h2>
          <p>Book your stay at Youth Hostel Agra: affordable, safe and government approved accommodation.</p>
          <div className="cta-band__row">
            <Link to="/rooms" className="btn btn-dark">Book now</Link>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="btn btn-wa">💬 WhatsApp us</a>
          </div>
        </div>
      </section>

      <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>
    </div>
  );
}
