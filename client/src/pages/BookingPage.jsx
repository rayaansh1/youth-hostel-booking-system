import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { getProduct, isNightly, quote, WHATSAPP_NUMBER, SOCIAL } from '../data/rooms';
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
  const [step, setStep] = useState('form');
  const [agree, setAgree] = useState(false);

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

    setStep('review');
    window.scrollTo({ top: 0 });
  };

  // Open WhatsApp in this tab. The thank-you page is shown only when the guest
  // comes back from WhatsApp (never before the message has been opened).
  const goWhatsApp = (url, state) => {
    try { sessionStorage.setItem('yha_pending', JSON.stringify(state)); } catch (e) { /* ignore */ }
    window.location.href = url;
  };

  React.useEffect(() => {
    const check = () => {
      let raw = null;
      try { raw = sessionStorage.getItem('yha_pending'); } catch (e) { /* ignore */ }
      if (!raw) return;
      try { sessionStorage.removeItem('yha_pending'); } catch (e) { /* ignore */ }
      navigate('/booking-confirm', { state: JSON.parse(raw) });
    };
    const onVis = () => { if (document.visibilityState === 'visible') check(); };
    check(); // returned via the back button (page reloaded)
    window.addEventListener('pageshow', check);
    document.addEventListener('visibilitychange', onVis);
    return () => { window.removeEventListener('pageshow', check); document.removeEventListener('visibilitychange', onVis); };
  }, [navigate]);

  const confirmBooking = async () => {
    if (!agree) return;
    setFormError('');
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

    const advance = Math.ceil(total / 2);
    const bookingId0 = 'YHA' + Date.now().toString().slice(-6);
    const buildMsg = (id) => `🏨 *NEW BOOKING REQUEST - Youth Hostel Agra*\n\n📋 *Ref:* ${id}\n👤 *Guest:* ${payload.guestName}\n📞 *Phone:* ${payload.guestPhone}\n📧 *Email:* ${payload.guestEmail}\n🛏️ *Room:* ${product.name} · ${plan.label}\n📅 *Check-in:* ${form.checkIn}\n📅 *Check-out:* ${checkOut}\n👥 *Guests:* ${payload.guests}\n💰 *Total:* ₹${total}\n💳 *50% advance:* ₹${advance}\n📝 *Requests:* ${payload.specialRequests || 'None'}\n\n✅ Guest has read and agreed to the booking terms.`;
    setLoading(true);
    try {
      const res = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      const data = await res.json();
      if (!data.booking) throw new Error('Unexpected response');
      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMsg(data.booking.bookingId || bookingId0))}`;
      goWhatsApp(whatsappURL, { booking: data.booking, whatsappURL });
    } catch (err) {
      // Backend unreachable: fall back to a WhatsApp-only request so the guest is never stuck.
      const bookingId = bookingId0;
      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMsg(bookingId))}`;
      goWhatsApp(whatsappURL, {
        offline: true,
        whatsappURL,
        booking: { bookingId, ...payload, checkIn: form.checkIn, checkOut },
      });
    } finally {
      setLoading(false);
    }
  };

  const aria =(k) => ({ id: `f-${k}`, 'aria-invalid': errors[k] ? 'true' : 'false', 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  if (step === 'review') {
    const advance = Math.ceil(total / 2);
    const isRoom = product.group === 'rooms';
    const isDorm = product.group === 'dorms';
    const terms = [
      { en: 'This is a booking request only. The hostel office will reply to you on WhatsApp.', hi: 'यह केवल बुकिंग अनुरोध है। हॉस्टल कार्यालय आपको व्हाट्सएप पर उत्तर देगा।' },
      { en: `The office will send you a payment QR code on WhatsApp. Pay 50% of the total amount (${formatINR(advance)}) and send the payment screenshot to the office.`, hi: `कार्यालय आपको व्हाट्सएप पर भुगतान का QR कोड भेजेगा। कुल राशि का 50% (${formatINR(advance)}) जमा करें और भुगतान का स्क्रीनशॉट कार्यालय को भेजें।` },
      { en: 'Your booking will be considered confirmed only after this payment is received. Until then it is not confirmed.', hi: 'यह भुगतान प्राप्त होने के बाद ही आपकी बुकिंग मान्य (कन्फर्म) मानी जाएगी। तब तक बुकिंग कन्फर्म नहीं है।' },
      { en: 'The hostel will give you a booking number. Please tell this booking number at the reception before making the final payment.', hi: 'हॉस्टल आपको एक बुकिंग नंबर देगा। अंतिम भुगतान करने से पहले कृपया यह बुकिंग नंबर रिसेप्शन पर बताएं।' },
      ...(isRoom ? [{ en: 'Maximum 2 persons per room. Children above 5 years pay 50% of the room tariff.', hi: 'प्रत्येक कमरे में अधिकतम 2 व्यक्ति। 5 वर्ष से अधिक आयु के बच्चों के लिए कमरे के टैरिफ का 50% शुल्क लगेगा।' }] : []),
      ...(isDorm ? [{ en: 'Dormitory rate: students ₹200 and others ₹300 per person per night. Full dormitory (20 people): ₹6,000. Any discount for social-media followers is at the office’s discretion.', hi: 'डॉर्मिटरी दर: विद्यार्थी ₹200 और अन्य ₹300 प्रति व्यक्ति प्रति रात। पूरी डॉर्मिटरी (20 व्यक्ति): ₹6,000। सोशल मीडिया फॉलोअर्स के लिए छूट कार्यालय के विवेक पर होगी।' }] : []),
      ...((isRoom || isDorm) ? [{ en: 'Parking is free for hostel guests only.', hi: 'पार्किंग केवल हॉस्टल में ठहरने वाले अतिथियों के लिए निःशुल्क है।' }] : []),
      ...(product.hourly ? [{ en: 'Dining is for groups of 15 to 100 people at ₹600 per hour.', hi: 'डाइनिंग 15 से 100 व्यक्तियों के समूह के लिए ₹600 प्रति घंटा है।' }] : []),
    ];
    return (
      <div className="v2" style={{ paddingTop: 'calc(var(--nav-h) + 32px)', paddingBottom: 72 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <button type="button" className="link-btn" onClick={() => setStep('form')} style={{ marginBottom: 14, display: 'block' }}>← Edit details</button>
          <span className="eyebrow">Step 2 of 2</span>
          <h1 className="title" style={{ marginBottom: 24 }}>Review &amp; confirm</h1>

          <section className="panel" style={{ marginBottom: 20 }}>
            <h2 style={{ font: '700 18px var(--display)', color: 'var(--navy)', marginBottom: 12 }}>Booking summary</h2>
            <div className="summary__row"><span>Guest</span><b>{form.guestName}</b></div>
            <div className="summary__row"><span>Phone</span><b>{form.guestPhone}</b></div>
            <div className="summary__row"><span>Room</span><b>{product.name} · {plan.label}</b></div>
            <div className="summary__row"><span>{nightly ? 'Check-in' : 'Date'}</span><b>{formatDate(form.checkIn)}</b></div>
            {nightly && <div className="summary__row"><span>Check-out</span><b>{formatDate(form.checkOut)}</b></div>}
            <div className="summary__row"><span>Guests</span><b>{guestCount}</b></div>
            <div className="summary__row"><span>Total</span><b>{formatINR(total)}</b></div>
            <div className="summary__total"><span style={{ color: 'var(--navy)', fontWeight: 700 }}>50% advance</span><strong>{formatINR(advance)}</strong></div>
          </section>

          <section className="panel" style={{ marginBottom: 20 }}>
            <h2 style={{ font: '700 18px var(--display)', color: 'var(--navy)', marginBottom: 12 }}>Booking terms / बुकिंग की शर्तें</h2>
            <ol style={{ paddingLeft: 24, display: 'grid', gap: 14, listStyle: 'decimal' }}>
              {terms.map((t) => (
                <li key={t.en} style={{ lineHeight: 1.55 }}>
                  <div>{t.en}</div>
                  <div lang="hi" style={{ color: 'var(--muted)', marginTop: 2 }}>{t.hi}</div>
                </li>
              ))}
            </ol>
          </section>

          {isDorm && (
            <section className="panel" style={{ marginBottom: 20, background: 'var(--sky)', borderColor: 'var(--sky-2)' }}>
              <h2 style={{ font: '700 18px var(--display)', color: 'var(--navy)', marginBottom: 6 }}>Follow us &amp; get a discount</h2>
              <p style={{ lineHeight: 1.55 }}>Follow Youth Hostel Agra on social media. Followers may get a discount on dormitory bookings. Ask the office on WhatsApp.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                {SOCIAL.map((s) => <a key={s.id} className="btn btn-outline" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
              </div>
            </section>
          )}

          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: 16, border: '1px solid var(--line)', borderRadius: 14, background: '#fff', cursor: 'pointer' }}>
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ width: 22, height: 22, marginTop: 2, accentColor: 'var(--navy)', flex: 'none' }} />
            <span><b>I have read and agree to the above terms.</b></span>
          </label>

          {formError && <div className="alert" role="alert" style={{ marginTop: 16 }}>{formError}</div>}
          <button type="button" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 18 }} disabled={!agree || loading} onClick={confirmBooking}>
            {loading ? 'Please wait…' : 'Confirm booking on WhatsApp'}
          </button>
          <p style={{ color: 'var(--muted)', fontSize: 13.5, marginTop: 10, textAlign: 'center' }}>The office will reply on WhatsApp.</p>
        </div>
      </div>
    );
  }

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
              The office replies on WhatsApp. Your booking is final only after 50% advance is paid online.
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
