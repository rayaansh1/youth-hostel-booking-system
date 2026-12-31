import React, { useState, useEffect } from 'react';

const initials = (name = '') => name.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ guestName: '', rating: 5, comment: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [sending, setSending] = useState(false);
  const [hover, setHover] = useState(0);
  const [filter, setFilter] = useState(0);

  useEffect(() => {
    let alive = true;
    fetch('/api/reviews')
      .then(r => (r.ok ? r.json() : []))
      .then(data => { if (alive && Array.isArray(data)) setReviews(data); })
      .catch(() => {})
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const avgRating = reviews.length ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) : null;
  const filtered = filter === 0 ? reviews : reviews.filter(r => r.rating === filter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.guestName || !form.comment) return;
    setSending(true); setSubmitError('');
    try {
      const res = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Could not submit your review. Please try again.');
      setForm({ guestName: '', rating: 5, comment: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) { setSubmitError(err.message || 'Could not submit your review.'); }
    setSending(false);
  };

  const stars = (n, interactive = false, size = 20) => Array.from({ length: 5 }).map((_, i) => (
    <span key={i} onClick={interactive ? () => setForm(f => ({ ...f, rating: i + 1 })) : undefined}
      onMouseEnter={interactive ? () => setHover(i + 1) : undefined}
      onMouseLeave={interactive ? () => setHover(0) : undefined}
      style={{ color: (interactive ? (hover || form.rating) : n) > i ? '#E8A100' : '#CBD5E4', fontSize: size, cursor: interactive ? 'pointer' : 'default', transition: 'color 0.15s' }}>★</span>
  ));

  return (
    <div className="v2" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Guest feedback</span>
          <h1>Guest Reviews</h1>
          {avgRating ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ font: '800 44px var(--display)', color: 'var(--navy)' }}>{avgRating}</span>
              <div>
                <div>{stars(Math.round(avgRating), false, 24)}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>Based on {reviews.length} approved review{reviews.length > 1 ? 's' : ''}</div>
              </div>
            </div>
          ) : (
            <p className="lead">Read what our guests say about their stay.</p>
          )}
        </div>
      </header>

      <section className="section section--alt" style={{ paddingTop: 56 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 40, alignItems: 'start' }}>
            <div style={{ minWidth: 0 }}>
              {reviews.length > 0 && (
                <div className="chips" style={{ marginBottom: 24 }}>
                  {[0, 5, 4, 3, 2, 1].map(n => (
                    <button key={n} type="button" onClick={() => setFilter(n)} className={'chip' + (filter === n ? ' is-active' : '')}>
                      {n === 0 ? 'All' : n + ' ★'}
                    </button>
                  ))}
                </div>
              )}
              {loading ? (
                <div className="panel" style={{ textAlign: 'center', color: 'var(--muted)' }}>Loading reviews...</div>
              ) : reviews.length === 0 ? (
                <div className="panel" style={{ textAlign: 'center', padding: '48px 24px' }}>
                  <div style={{ fontSize: 40, marginBottom: 10 }}>⭐</div>
                  <p style={{ color: 'var(--navy)', fontWeight: 600 }}>No reviews yet. Be the first to share your stay.</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="panel" style={{ textAlign: 'center', color: 'var(--muted)' }}>No reviews with this rating.</div>
              ) : (
                <div style={{ display: 'grid', gap: 16 }}>
                  {filtered.map(r => (
                    <div key={r._id || r.id} className="quote">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{initials(r.guestName)}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)' }}>{r.guestName}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <div>{stars(r.rating, false, 14)}</div>
                            {r.createdAt && <span style={{ fontSize: 12, color: 'var(--muted)' }}>{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>}
                          </div>
                        </div>
                        {r.roomType && <span className="tag">{r.roomType}</span>}
                      </div>
                      <p style={{ fontSize: 15 }}>{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="panel" style={{ minWidth: 0 }}>
              <h2 style={{ marginBottom: 6 }}>Write a Review</h2>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20 }}>Reviews appear on this page after approval by the hostel office.</p>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '28px 12px', background: 'var(--green-bg)', borderRadius: 12 }}>
                  <div style={{ fontSize: 40, marginBottom: 10 }}>⭐</div>
                  <div style={{ font: '800 18px var(--display)', color: 'var(--navy)' }}>Thank you!</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6 }}>Your review has been submitted for approval.</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {submitError && <div className="alert">{submitError}</div>}
                  <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="field">
                      <label htmlFor="rv-name">Name</label>
                      <input id="rv-name" className="input" type="text" placeholder="Your name" value={form.guestName} onChange={e => setForm({ ...form, guestName: e.target.value })} required />
                    </div>
                    <div className="field">
                      <label>Your Rating</label>
                      <div style={{ display: 'flex', gap: 4 }}>{stars(0, true, 32)}</div>
                    </div>
                    <div className="field">
                      <label htmlFor="rv-text">Your Review</label>
                      <textarea id="rv-text" className="input" placeholder="Share your experience..." value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })} required rows={4} />
                    </div>
                    <button type="submit" disabled={sending} className="btn btn-primary btn-block btn-lg">{sending ? 'Submitting...' : 'Submit Review'}</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
