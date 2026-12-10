import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import RoomCard from '../components/RoomCard';
import SearchBar from '../components/SearchBar';
import { PRODUCTS, minPrice } from '../data/rooms';
import { nightsBetween, formatDate } from '../utils/dates';
import heroImg from '../assets/images/slide1.jpeg';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'stay', label: 'Rooms & beds' },
  { id: 'venue', label: 'Venues' },
  { id: 'dining', label: 'Dining' },
];

export default function RoomsPage() {
  const [params] = useSearchParams();
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('recommended');

  const checkIn = params.get('checkIn') || '';
  const checkOut = params.get('checkOut') || '';
  const guests = params.get('guests') || '1';
  const nights = nightsBetween(checkIn, checkOut);
  const hasDates = nights > 0;

  // carry dates into every Reserve link
  const search = useMemo(() => {
    const q = new URLSearchParams();
    if (hasDates) { q.set('checkIn', checkIn); q.set('checkOut', checkOut); }
    if (params.get('guests')) q.set('guests', guests);
    const s = q.toString();
    return s ? `?${s}` : '';
  }, [hasDates, checkIn, checkOut, guests, params]);

  const list = useMemo(() => {
    const base = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.kind === filter);
    if (sort === 'low') return [...base].sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === 'high') return [...base].sort((a, b) => minPrice(b) - minPrice(a));
    return base;
  }, [filter, sort]);

  return (
    <div className="v2">
      <header className="page-head" style={{ backgroundImage: `linear-gradient(180deg, rgba(13,13,13,0.7), #0D0D0D), url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <span className="eyebrow">Accommodation</span>
          <h1>Rooms, venues &amp; dining</h1>
          <p className="lead" style={{ maxWidth: 560 }}>Affordable stays by the Government of India, from dormitory beds to air-conditioned rooms.</p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <SearchBar compact initial={{ checkIn, checkOut, guests }} />
          </div>

          {hasDates && (
            <div className="notice" role="status">
              Showing prices for <b>{nights} night{nights > 1 ? 's' : ''}</b> · {formatDate(checkIn)} → {formatDate(checkOut)} · {guests} guest{guests === '1' ? '' : 's'}
            </div>
          )}

          <div className="toolbar">
            <div className="chips" role="group" aria-label="Filter by type">
              {FILTERS.map((f) => (
                <button key={f.id} className={`chip${filter === f.id ? ' is-active' : ''}`} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}>{f.label}</button>
              ))}
            </div>
            <label className="sr-only" htmlFor="sort">Sort by</label>
            <select id="sort" className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recommended">Sort: Recommended</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>

          <div className="grid grid--rooms">
            {list.map((p) => <RoomCard key={p.id} product={p} nights={hasDates ? nights : 0} search={search} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
