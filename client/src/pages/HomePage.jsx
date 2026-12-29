import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import ExploreScroll from '../components/home/ExploreScroll';
import RoomCard from '../components/RoomCard';
import PhotoCarousel from '../components/PhotoCarousel';
import Aurora from '../components/motion/Aurora';
import Reveal from '../components/motion/Reveal';
import Marquee from '../components/motion/Marquee';
import Counter from '../components/motion/Counter';
import Magnetic from '../components/motion/Magnetic';
import { PRODUCTS, RESOURCE_CENTRE, PARKING, WHATSAPP_NUMBER, PHONES, EMAIL, ADDRESS, SOCIAL } from '../data/rooms';

import exploreTajMahal from '../assets/images/explore_taj_mahal.jpeg';
import exploreAgraFort from '../assets/images/explore_agra_fort.jpg';
import exploreFatehpur from '../assets/images/explore_fatehpur_sikri.jpg';
import exploreItmad from '../assets/images/explore_itmad_ul_daula.jpg';
import exploreSikandra from '../assets/images/explore_sikandra.jpg';
import exploreMehtab from '../assets/images/explore_mehtab_bagh.jpg';
import exploreSaheed from '../assets/images/explore_saheed_park.jpg';
import officeImg from '../assets/images/office.jpeg';
import desk1 from '../assets/images/reception1.jpeg';
import desk2 from '../assets/images/reception2.jpeg';

const DESK_PHOTOS = [desk1, desk2];
const DESK_STAFF = ['B.S. Raghubanshi', 'K.K. Tiwari'];
import receptionImg from '../assets/images/reception1.jpeg';

const EXPLORE = [
  { id: 'taj-mahal', name: 'Taj Mahal', dist: '3 km', desc: 'The world-renowned monument of eternal love', img: exploreTajMahal },
  { id: 'agra-fort', name: 'Agra Fort', dist: '2.5 km', desc: 'A mighty UNESCO World Heritage fortress', img: exploreAgraFort },
  { id: 'itmad-ul-daula', name: 'Itmad-ul-Daula', dist: '4 km', desc: 'The "Baby Taj", an exquisite white marble tomb', img: exploreItmad },
  { id: 'mehtab-bagh', name: 'Mehtab Bagh', dist: 'Near Taj', desc: 'The best sunset view of the Taj Mahal', img: exploreMehtab },
  { id: 'saheed-smarak-park', name: 'Saheed Smarak Park', dist: '2 km', desc: 'A serene memorial park in the heart of Agra', img: exploreSaheed },
  { id: 'sikandra', name: 'Sikandra', dist: '13 km', desc: "Emperor Akbar's grand mausoleum", img: exploreSikandra },
  { id: 'fatehpur-sikri', name: 'Fatehpur Sikri', dist: '40 km', desc: 'The abandoned Mughal capital, a UNESCO site', img: exploreFatehpur },
];

const TICKER = EXPLORE.map((p) => ({ label: p.name, note: p.dist }));

const STEPS = [
  { n: '01', title: 'Pick your dates', text: 'Choose check-in, check-out and guests, then see live prices for every room.' },
  { n: '02', title: 'Send your request', text: 'Fill in your details. No payment now. Your request is saved with the hostel.' },
  { n: '03', title: 'Get confirmed', text: 'The hostel confirms on WhatsApp or phone. Show your reference ID at check-in.' },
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

const FACILITIES = [
  { icon: '📶', t: 'Wi-Fi', s: 'In the conference hall and common areas' },
  { icon: '🎥', t: '24/7 CCTV', s: 'Round-the-clock surveillance' },
  { icon: '🚗', t: 'Parking', s: 'Included for hostel guests' },
  { icon: '🍽️', t: 'Dining area', s: 'Group dining, 15 to 100 people' },
  { icon: '🎤', t: 'Conference hall', s: 'AC, sound system, projector-ready' },
  { icon: '🛋️', t: 'Mini lobby', s: 'For up to 35 people' },
  { icon: '🛎️', t: 'Reception desk', s: 'Open 24 hours' },
  { icon: '🚿', t: 'Hot water', s: 'In selected rooms' },
];

const WA = `https://wa.me/${WHATSAPP_NUMBER}`;

function SectionHead({ eyebrow, title, lead, align = 'center' }) {
  return (
    <Reveal className={`section-head${align === 'left' ? ' section-head--left' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="title">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

function Feature({ data, flip, children, cta }) {
  return (
    <Reveal className={`feature${flip ? ' feature--flip' : ''}`}>
      <div className="feature__media"><PhotoCarousel photos={data.photos} alt={data.name} /></div>
      <div className="feature__body">
        <span className="badge" style={{ alignSelf: 'flex-start', position: 'static' }}>{data.tag}</span>
        <h3>{data.name}</h3>
        <p>{data.desc}</p>
        {children}
        {cta}
      </div>
    </Reveal>
  );
}

export default function HomePage() {
  const [expanded, setExpanded] = useState(false);
  const [reviews, setReviews] = useState([]);

  // Only real, approved reviews from the API are ever shown on the home page.
  useEffect(() => {
    let alive = true;
    fetch('/api/reviews')
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => { if (alive && Array.isArray(d)) setReviews(d.filter((x) => x.rating >= 4).slice(0, 3)); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const pick = (g) => PRODUCTS.filter((p) => p.group === g);
  const years = new Date().getFullYear() - 1956;

  return (
    <div className="v2 v3">
      <Hero />

      <div className="ticker" aria-label="Nearby landmarks"><Marquee items={TICKER} /></div>

      {/* OFFICE TEASER + FRIENDLY DESK */}
      <section className="section host" id="host">
        <div className="container">
          <Reveal className="feature">
            <div className="feature__media" style={{ minHeight: 320 }}>
              <img src={officeImg} alt="Dr. Shravan Kumar Sehgal, District Youth Officer, Agra" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% 40%', display: 'block' }} loading="lazy" />
            </div>
            <div className="feature__body">
              <span className="badge" style={{ alignSelf: 'flex-start', position: 'static' }}>Since 26 August 2023</span>
              <h3>Dr. Shravan Kumar Sehgal</h3>
              <p><b>District Youth Officer, Agra</b> and In-charge, Youth Hostel Agra. He works actively for the empowerment of the youth and for the country.</p>
              <Link to="/youth-office" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Visit the Youth Office</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt" id="desk">
        <div className="container">
          <Reveal className="feature feature--flip">
            <div className="feature__media"><PhotoCarousel photos={DESK_PHOTOS} alt="Reception desk at Youth Hostel Agra" /></div>
            <div className="feature__body">
              <span className="badge" style={{ alignSelf: 'flex-start', position: 'static' }}>Open 24 hours</span>
              <h3>Our friendly reception desk</h3>
              <p>Our receptionists welcome you, help with check-in and check-out, and answer your questions about rooms, rates and Agra.</p>
              <ul className="check-list" style={{ margin: '4px 0 8px' }}>
                {DESK_STAFF.map((n) => <li key={n}><span aria-hidden="true">🛎️</span>{n}, Receptionist</li>)}
              </ul>
              <div className="host__cta">
                <a className="btn btn-wa" href={WA} target="_blank" rel="noreferrer">💬 WhatsApp the desk</a>
                {PHONES.map((p) => <a key={p.tel} className="btn btn-outline" href={`tel:${p.tel}`}>📞 {p.display}</a>)}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ROOMS */}
      <section className="section" id="rooms">
        <div className="container">
          <SectionHead eyebrow="Stay" title={<>Rooms &amp; <em>dormitories</em></>} lead="Every room fits up to 2 people. Children above 5 years pay 50% of the tariff. Student dormitory beds are a fixed ₹200." />
          <div className="grid grid--rooms">
            {[...pick('rooms'), ...pick('dorms')].map((p) => <RoomCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* SPACES */}
      <section className="section section--alt" id="spaces">
        <div className="container">
          <SectionHead eyebrow="Events &amp; gatherings" title={<>Halls &amp; <em>shared spaces</em></>} lead="Hold a workshop, a seminar or a group meal on the premises." />
          <div className="grid grid--rooms">
            {pick('spaces').map((p) => <RoomCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* RESOURCE CENTRE + PARKING */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Beyond the bed" title={<>More for <em>students</em> and guests</>} />
          <Feature data={RESOURCE_CENTRE}>
            <div className="act-grid">
              {RESOURCE_CENTRE.groups.map((g) => (
                <div key={g.title} className="act"><span aria-hidden="true">{g.icon}</span><div><b>{g.title}</b><small>{g.text}</small></div></div>
              ))}
            </div>
          </Feature>
          <Feature data={PARKING} flip cta={<Link to="/rooms" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Book a room to use parking</Link>} />
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Facilities" title={<>Everything you <em>need</em></>} />
          <div className="facility-grid">
            {FACILITIES.map((f, i) => (
              <Reveal key={f.t} delay={(i % 4) * 0.06}>
                <div className="facility"><span className="facility__icon" aria-hidden="true">{f.icon}</span><div><strong>{f.t}</strong><small>{f.s}</small></div></div>
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <div className="facility facility--new"><span className="tag">New · Students only</span><span className="facility__icon" aria-hidden="true">📚</span><div><strong>Resource Centre</strong><small>Library, games, computers, yoga</small></div></div>
            </Reveal>
          </div>
        </div>
      </section>

      <ExploreScroll places={EXPLORE} />

      {/* STATS */}
      <section className="stats">
        <Aurora intense />
        <div className="container stats__grid">
          <div><div className="stat__num"><Counter to={years} suffix="+" /></div><div className="stat__label">Years of Youth Hostel movement in India</div></div>
          <div><div className="stat__num">₹<Counter to={200} /></div><div className="stat__label">Student dormitory rate per night</div></div>
          <div><div className="stat__num"><Counter to={100} suffix="" /></div><div className="stat__label">Guests our dining area can host</div></div>
          <div><div className="stat__num">24/7</div><div className="stat__label">Reception and CCTV</div></div>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="container split">
          <Reveal className="about-img"><img src={exploreTajMahal} alt="Agra" loading="lazy" /></Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Our story</span>
            <h2 className="title">The Youth Hostel <em>movement</em></h2>
            <p className={`prose${expanded ? '' : ' is-clamped'}`} style={{ margin: '18px 0 22px' }}>{HISTORY}</p>
            <button className="link-btn" onClick={() => setExpanded((v) => !v)}>{expanded ? 'Show less' : 'Read more'}</button>
          </Reveal>
        </div>
      </section>

      {/* STEPS */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Simple process" title={<>Book in <em>3 steps</em></>} />
          <div className="steps3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12} className="step3">
                <span className="step3__n">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Guest reviews" title={<>What guests <em>say</em></>} />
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
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Good to know" title={<>Frequently asked <em>questions</em></>} />
          <Reveal className="faq">{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</Reveal>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section" id="location">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Find us</span>
            <h2 className="title">Right in the <em>heart</em> of Agra</h2>
            <div className="contact-list">
              <div><span aria-hidden="true">📍</span><span>{ADDRESS}</span></div>
              {PHONES.map((p) => <div key={p.tel}><span aria-hidden="true">📞</span><a href={`tel:${p.tel}`}>{p.display}</a></div>)}
              <div><span aria-hidden="true">✉️</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
              {SOCIAL.map((s) => <div key={s.id}><span aria-hidden="true">📸</span><a href={s.href} target="_blank" rel="noreferrer">{s.label} {s.handle}</a></div>)}
              <div><span aria-hidden="true">⏰</span><span>Open 24 hours</span></div>
            </div>
            <a className="btn btn-outline" href="https://www.google.com/maps/search/?api=1&query=Youth+Hostel+Agra" target="_blank" rel="noreferrer">Get directions →</a>
          </Reveal>
          <Reveal delay={0.1}>
            <iframe className="map-frame" title="Map showing Youth Hostel Agra" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Youth+Hostel+Agra&output=embed" />
          </Reveal>
        </div>
      </section>

      <section className="final">
        <Aurora intense />
        <div className="container final__inner">
          <Reveal><h2>Ready to experience <em>Agra</em>?</h2></Reveal>
          <Reveal delay={0.1}><p>Affordable, safe and government approved. Book your stay at Youth Hostel Agra today.</p></Reveal>
          <Reveal delay={0.2} className="final__row">
            <Magnetic><Link to="/rooms" className="btn btn-white btn-lg">Book your stay</Link></Magnetic>
            <Magnetic><a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg">💬 WhatsApp us</a></Magnetic>
          </Reveal>
        </div>
      </section>

      <a href={WA} target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>
    </div>
  );
}
