import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { todayISO, addDays } from '../utils/dates';

// Booking-style date + guests search. Sends the guest to /rooms with the
// dates in the URL so prices and the booking form are pre-filled.
export default function SearchBar({ initial = {}, compact = false, variant = 'light' }) {
  const navigate = useNavigate();
  const today = todayISO();
  const [checkIn, setCheckIn] = useState(initial.checkIn || '');
  const [checkOut, setCheckOut] = useState(initial.checkOut || '');
  const [guests, setGuests] = useState(String(initial.guests || 1));
  const [error, setError] = useState('');

  const onCheckIn = (v) => {
    setCheckIn(v);
    if (v && (!checkOut || checkOut <= v)) setCheckOut(addDays(v, 1));
    setError('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!!checkIn !== !!checkOut) { setError('Please choose both check-in and check-out dates.'); return; }
    if (checkIn && checkOut <= checkIn) { setError('Check-out must be after check-in.'); return; }
    const q = new URLSearchParams();
    if (checkIn) { q.set('checkIn', checkIn); q.set('checkOut', checkOut); }
    q.set('guests', guests);
    navigate(`/rooms?${q.toString()}`);
  };

  return (
    <form className={`search${compact ? ' search--compact' : ''}${variant === 'glass' ? ' search--glass' : ''}`} onSubmit={submit} role="search" aria-label="Search stays">
      <div className="search__field">
        <label htmlFor={`ci-${compact}`}>Check-in</label>
        <input id={`ci-${compact}`} type="date" min={today} value={checkIn} onChange={(e) => onCheckIn(e.target.value)} />
      </div>
      <div className="search__field">
        <label htmlFor={`co-${compact}`}>Check-out</label>
        <input id={`co-${compact}`} type="date" min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)} value={checkOut} onChange={(e) => { setCheckOut(e.target.value); setError(''); }} />
      </div>
      <div className="search__field">
        <label htmlFor={`g-${compact}`}>Guests</label>
        <select id={`g-${compact}`} value={guests} onChange={(e) => setGuests(e.target.value)}>
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn-gold search__go">{compact ? 'Update' : 'Search rooms'}</button>
      {error && <div className="search__error" role="alert">{error}</div>}
    </form>
  );
}
