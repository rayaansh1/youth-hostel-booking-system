import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import RoomCard from '../components/RoomCard';
import StaySections from '../components/StaySections';
import SearchBar from '../components/SearchBar';
import PhotoCarousel from '../components/PhotoCarousel';
import { PRODUCTS, RESOURCE_CENTRE, PARKING, minPrice } from '../data/rooms';
import { nightsBetween, formatDate } from '../utils/dates';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'dorms', label: 'Dormitories' },
  { id: 'spaces', label: 'Halls & dining' },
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
    const base = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.group === filter);
    if (sort === 'low') return [...base].sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === 'high') return [...base].sort((a, b) => minPrice(b) - minPrice(a));
    return base;
  }, [filter, sort]);

  const grouped = filter === 'all' && sort === 'recommended';

  return (
    <div className="v2">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Accommodation</span>
          <h1>Rooms, halls &amp; facilities</h1>
          <p className="lead" style={{ maxWidth: 600 }}>Government-run stays by the Ministry of Youth Affairs &amp; Sports, from student dormitory beds to air-conditioned rooms.</p>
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

          {!grouped && (
            <>
              <div className="grid grid--rooms">
                {list.map((p) => <RoomCard key={p.id} product={p} nights={hasDates ? nights : 0} guests={Number(guests) || 1} search={search} />)}
              </div>
              {filter === 'spaces' && (
                <div className="grid grid--rooms" style={{ marginTop: 32 }}>
                  {[RESOURCE_CENTRE, PARKING].map((x) => (
                    <article key={x.name} className="room-card">
                      <div className="room-card__media"><PhotoCarousel photos={x.photos} alt={x.name} /><span className="badge">{x.tag}</span></div>
                      <div className="room-card__body"><h3>{x.name}</h3><p style={{ color: 'var(--muted)', fontSize: 14 }}>{x.desc}</p></div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {grouped && <StaySections nights={hasDates ? nights : 0} guests={Number(guests) || 1} search={search} />}
    </div>
  );
}
