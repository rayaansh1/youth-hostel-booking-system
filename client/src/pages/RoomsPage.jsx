import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import StaySections from '../components/StaySections';
import { nightsBetween, formatDate } from '../utils/dates';

export default function RoomsPage() {
  const [params] = useSearchParams();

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

  return (
    <div className="v2">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Accommodation</span>
          <h1>Rooms, halls &amp; facilities</h1>
          <p className="lead" style={{ maxWidth: 600 }}>Government-run stays by the Ministry of Youth Affairs &amp; Sports, from student dormitory beds to air-conditioned rooms.</p>
        </div>
      </header>

      {hasDates && (
        <div className="container" style={{ paddingTop: 24 }}>
          <div className="notice" role="status">
            Showing prices for <b>{nights} night{nights > 1 ? 's' : ''}</b> · {formatDate(checkIn)} → {formatDate(checkOut)} · {guests} guest{guests === '1' ? '' : 's'}
          </div>
        </div>
      )}

      <StaySections nights={hasDates ? nights : 0} guests={Number(guests) || 1} search={search} />
    </div>
  );
}
