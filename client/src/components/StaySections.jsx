import React from 'react';
import RoomCard from './RoomCard';
import PhotoCarousel from './PhotoCarousel';
import Reveal from './motion/Reveal';
import { getProduct, RESOURCE_CENTRE, PARKING } from '../data/rooms';

// What the guest is booking, in a clear order: rooms, dormitories, halls, dining, parking.
const SECTIONS = [
  { id: 'rooms', nav: 'Rooms', title: 'Rooms', note: 'Private rooms for up to 2 guests. Price is per room, per night.', ids: ['delux', 'ac', 'non-ac'] },
  { id: 'dorms', nav: 'Dormitories', title: 'Dormitories', note: 'Shared beds for students and groups. Price is per person, per night.', ids: ['dormitory'] },
  { id: 'halls', nav: 'Lobby & Conference', title: 'Mini Lobby & Conference Hall', note: 'Halls for meetings, seminars and events. Booked by time slot.', ids: ['lounge', 'conference'] },
  { id: 'dining', nav: 'Dining', title: 'Dining Area', note: 'Group dining for 15 to 100 people. Booked per hour.', ids: ['dining'] },
];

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

function Head({ n, title, note }) {
  return (
    <Reveal className="stay__head">
      <span className="stay__n" aria-hidden="true">{n}</span>
      <div><h2 className="stay__title">{title}</h2><p className="stay__note">{note}</p></div>
    </Reveal>
  );
}

export default function StaySections({ nights = 0, guests = 1, search = '' }) {
  const links = [...SECTIONS.map((s) => [s.id, s.nav]), ['parking', 'Parking'], ['resource', 'Resource Centre']];
  return (
    <>
      <nav className="stay-jump" aria-label="Jump to a section">
        <div className="container">
          {links.map(([id, label]) => <a key={id} href={`#sec-${id}`} className="chip">{label}</a>)}
        </div>
      </nav>

      {SECTIONS.map((s, i) => (
        <section key={s.id} id={`sec-${s.id}`} className={`section stay${i % 2 === 0 ? ' section--alt' : ''}`}>
          <div className="container">
            <Head n={String(i + 1).padStart(2, '0')} title={s.title} note={s.note} />
            <div className={`grid grid--rooms${s.ids.length === 1 ? ' grid--one' : s.ids.length === 2 ? ' grid--two' : ''}`}>
              {s.ids.map((id) => <RoomCard key={id} product={getProduct(id)} nights={nights} guests={guests} search={search} />)}
            </div>
          </div>
        </section>
      ))}

      <section id="sec-parking" className="section stay section--alt">
        <div className="container">
          <Head n="05" title="Parking" note="Free for hostel guests. Included with a room or dormitory booking." />
          <Feature data={PARKING} cta={<a href="#sec-rooms" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Book a room to use parking</a>} />
        </div>
      </section>

      <section id="sec-resource" className="section stay">
        <div className="container">
          <Head n="06" title="Resource Centre" note="For students only. Library, games, computers and yoga." />
          <Feature data={RESOURCE_CENTRE} flip>
            <div className="act-grid">
              {RESOURCE_CENTRE.groups.map((g) => (
                <div key={g.title} className="act"><span aria-hidden="true">{g.icon}</span><div><b>{g.title}</b><small>{g.text}</small></div></div>
              ))}
            </div>
          </Feature>
        </div>
      </section>
    </>
  );
}
