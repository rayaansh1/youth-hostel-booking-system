import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { getProduct, isNightly, quote, WHATSAPP_NUMBER } from '../data/rooms';
import { todayISO, addDays, nightsBetween, formatDate, formatINR } from '../utils/dates';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Defined at module level so inputs keep focus while typing.
function Field({ id, label, error, children, full }) {
  return (
    <div className={`field${full ? ' field--full' : ''}`}>
      <label htmlFor={`f-${id}`}>{label}</label>
      {children}
      {error && <span className="field__error" id={`e-${id}`} role="alert">{error}</span>}
    </div>
  );
}

export default function BookingPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const product = getProduct(roomId);

  const today = todayISO();
  const [form, setForm] = useState(() => ({
    guestName: '', guestEmail: '', guestPhone: '',
    checkIn: params.get('checkIn') || '',
    checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '1',
    hours: '2',
    startTime: '',
    plan: params.get('plan') || '',
    specialRequests: '',
  }));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!product) {
    return (
      <div className="v2 container" style={{ padding: 'calc(var(--nav-h) + 80px) 24px', textAlign: 'center' }}>
        <h1 className="title">We couldn't find that room</h1>
        <p className="lead" style={{ marginBottom: 24 }}>The link may be old. Pick a room from the list.</p>
        <Link to="/rooms" className="btn btn-primary">View all rooms</Link>
      </div>
    );
  }

  const nightly = isNightly(product);
  const planId = form.plan || product.plans[0].id;
  const nights = nightly ? nightsBetween(form.checkIn, form.checkOut) : 0;
  const selected = product.plans.find((p) => p.id === planId) || product.plans[0];
  const fixedGuests = selected.fixedGuests;
  const guestCount = fixedGuests || Number(form.guests) || 1;
  const hours = Number(form.hours) || 1;
  const { plan, total, detail } = quote(product, planId, { nights, guests: guestCount, hours });
  const minG = product.minGuests || 1;
  const maxG = fixedGuests || product.maxGuests || 10;

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const onCheckIn = (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, checkIn: v, checkOut: nightly && (!f.checkOut || f.checkOut <= v) ? addDays(v, 1) : f.checkOut }));
    setErrors((x) => ({ ...x, checkIn: undefined, checkOut: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.guestName.trim().length < 2) e.guestName = 'Please enter your full name.';
    if (!EMAIL_RE.test(form.guestEmail.trim())) e.guestEmail = 'Enter a valid email address.';
    if (form.guestPhone.replace(/\D/g, '').length < 10) e.guestPhone = 'Enter a 10-digit phone number.';
    if (!form.checkIn) e.checkIn = nightly ? 'Choose a check-in date.' : 'Choose a date.';
    else if (form.checkIn < today) e.checkIn = 'Date cannot be in the past.';
    if (nightly) {
      if (!form.checkOut) e.checkOut = 'Choose a check-out date.';
      else if (form.checkOut <= form.checkIn) e.checkOut = 'Check-out must be after check-in.';
    }
    const g = guestCount;
    if (!(g >= minG && g <= maxG)) e.guests = minG > 1 ? `Groups must be ${minG} to ${maxG} people.` : `Guests must be between 1 and ${maxG}.`;
    if (product.hourly && !(hours >= 1 && hours <= 12)) e.hours = 'Choose 1 to 12 hours.';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setFormError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    const checkOut = nightly ? form.checkOut : form.checkIn; // venues are single-day
    const payload = {
      guestName: form.guestName.trim(),
      guestEmail: form.guestEmail.trim(),
      guestPhone: form.guestPhone.trim(),
      roomType: product.id,
      roomName: product.name,
      plan: plan.label,
      checkIn: new Date(form.checkIn).toISOString(),
      checkOut: new Date(checkOut).toISOString(),
      guests: guestCount,
      totalAmount: total,
      specialRequests: [
        product.needsTime && form.startTime ? `Start time: ${form.startTime}` : '',
        product.hourly ? `Hours: ${hours}` : '',
        form.specialRequests.trim(),
      ].filter(Boolean).join(' | '),
    };

    setLoading(true);
    try {
      const res = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      const data = await res.json();
      if (!data.booking) throw new Error('Unexpected response');
      if (data.whatsappURL) window.open(data.whatsappURL, '_blank');
      navigate('/booking-confirm', { state: { booking: data.booking, whatsappURL: data.whatsappURL } });
    } catch (err) {
      // Backend unreachable: fall back to a WhatsApp-only request so the guest is never stuck.
      const bookingId = 'YHA' + Date.now().toString().slice(-6);
      const msg = `🏨 *NEW BOOKING REQUEST - Youth Hostel Agra*\n\n📋 *Ref:* ${bookingId}\n👤 *Guest:* ${payload.guestName}\n📞 *Phone:* ${payload.guestPhone}\n📧 *Email:* ${payload.guestEmail}\n🛏️ *Room:* ${product.name} · ${plan.label}\n📅 *Check-in:* ${form.checkIn}\n📅 *Check-out:* ${checkOut}\n👥 *Guests:* ${payload.guests}\n💰 *Total:* ₹${total}\n📝 *Requests:* ${payload.specialRequests || 'None'}`;
      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      window.open(whatsappURL, '_blank');
      navigate('/booking-confirm', {
        state: {
          offline: true,
          whatsappURL,
          booking: { bookingId, ...payload, checkIn: form.checkIn, checkOut },
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const aria =(k) => ({ id: `f-${k}`, 'aria-invalid': errors[k] ? 'true' : 'false', 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  return (
    <div className="v2" style={{ paddingTop: 'calc(var(--nav-h) + 32px)', paddingBottom: 72 }}>
      <div className="container">
        <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 12 }}>
          <Link to="/rooms" style={{ textDecoration: 'none', color: 'inherit' }}>← All rooms</Link>
        </nav>
        <span className="eyebrow">Reserve your stay</span>
        <h1 className="title" style={{ marginBottom: 32 }}>Book {product.name}</h1>

        <div className="book-layout">
          <form onSubmit={handleSubmit} noValidate>
            {formError && <div className="alert" role="alert">{formError}</div>}

            <section className="panel">
              <h2>{nightly ? 'Your stay' : 'Your booking'}</h2>
              <div className="form-grid">
                {product.plans.length > 1 && (
                  <div className="field field--full">
                    <label>{product.kind === 'stay' ? 'Rate' : 'Package'}</label>
                    <div className="plan-options" role="radiogroup">
                      {product.plans.map((p) => (
                        <label key={p.id} className={`plan-option${planId === p.id ? ' is-selected' : ''}`} style={{ textTransform: 'none', letterSpacing: 0, fontSize: 15, fontWeight: 500 }}>
                          <span><input type="radio" name="plan" value={p.id} checked={planId === p.id} onChange={set('plan')} /> &nbsp;{p.label}</span>
                          <b>{formatINR(p.price)}</b>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <Field id="checkIn" label={nightly ? 'Check-in' : 'Date'} error={errors.checkIn}>
                  <input className="input" type="date" min={today} value={form.checkIn} onChange={onCheckIn} {...aria('checkIn')} />
                </Field>
                {nightly ? (
                  <Field id="checkOut" label="Check-out" error={errors.checkOut}>
                    <input className="input" type="date" min={form.checkIn ? addDays(form.checkIn, 1) : addDays(today, 1)} value={form.checkOut} onChange={set('checkOut')} {...aria('checkOut')} />
                  </Field>
                ) : (
                  <div />
                )}
                <Field id="guests" label={nightly ? 'Guests' : 'Expected people'} error={errors.guests}>
                  <input className="input" type="number" inputMode="numeric" min={minG} max={maxG} value={fixedGuests || form.guests} disabled={!!fixedGuests} onChange={set('guests')} {...aria('guests')} />
                </Field>
                {product.needsTime && (
                  <Field id="startTime" label="Start time">
                    <input className="input" type="time" value={form.startTime} onChange={set('startTime')} id="f-startTime" />
                  </Field>
                )}
                {product.hourly && (
                  <Field id="hours" label="Hours" error={errors.hours}>
                    <input className="input" type="number" inputMode="numeric" min="1" max="12" value={form.hours} onChange={set('hours')} {...aria('hours')} />
                  </Field>
                )}
              </div>
            </section>

            <section className="panel">
              <h2>Guest details</h2>
              <div className="form-grid">
                <Field id="guestName" label="Full name" error={errors.guestName} full>
                  <input className="input" type="text" autoComplete="name" placeholder="As on your ID" value={form.guestName} onChange={set('guestName')} {...aria('guestName')} />
                </Field>
                <Field id="guestEmail" label="Email" error={errors.guestEmail}>
                  <input className="input" type="email" autoComplete="email" placeholder="you@example.com" value={form.guestEmail} onChange={set('guestEmail')} {...aria('guestEmail')} />
                </Field>
                <Field id="guestPhone" label="Phone" error={errors.guestPhone}>
                  <input className="input" type="tel" autoComplete="tel" inputMode="tel" placeholder="98765 43210" value={form.guestPhone} onChange={set('guestPhone')} {...aria('guestPhone')} />
                </Field>
                <Field id="specialRequests" label="Special requests (optional)" full>
                  <textarea className="input" placeholder="Arrival time, extra bed, dietary needs…" value={form.specialRequests} onChange={set('specialRequests')} id="f-specialRequests" />
                </Field>
              </div>
            </section>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ marginTop: 24, minHeight: 56, fontSize: 16 }}>
              {loading ? 'Sending request…' : `Request booking · ${formatINR(total)}`}
            </button>
            <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--muted)', marginTop: 12 }}>
              No payment needed now (online payment coming soon). The hostel confirms your request on WhatsApp or phone.
            </p>
          </form>

          <aside className="summary" aria-label="Booking summary">
            <img src={product.photos[0]} alt={product.name} />
            <div className="summary__body">
              <h2 style={{ font: '800 20px var(--display)', color: 'var(--navy)', marginBottom: 4 }}>{product.name}</h2>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 12 }}>{product.desc}</p>
              <div className="summary__row"><span>Rate</span><b>{plan.label} · {formatINR(plan.price)}</b></div>
              <div className="summary__row"><span>{nightly ? 'Check-in' : 'Date'}</span><b>{formatDate(form.checkIn)}</b></div>
              {nightly && <div className="summary__row"><span>Check-out</span><b>{formatDate(form.checkOut)}</b></div>}
              {nightly && <div className="summary__row"><span>Nights</span><b>{nights > 0 ? nights : '—'}</b></div>}
              <div className="summary__row"><span>Guests</span><b>{guestCount}</b></div>
              <div className="summary__row"><span>Calculation</span><b>{detail}</b></div>
              <div className="summary__total"><span style={{ color: 'var(--navy)', fontWeight: 700 }}>Total</span><strong>{formatINR(total)}</strong></div>
              <div className="room-card__tags" style={{ marginTop: 16 }}>
                {product.amenities.map((a) => <span key={a} className="tag">✓ {a}</span>)}
              </div>
              <a className="btn btn-wa btn-block" style={{ marginTop: 20 }} href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">💬 Questions? Chat with us</a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
