import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../motion/Reveal';

// 3D "coverflow" rail. Scrolling is native (smooth on every device). Cards
// swing in 3D as they pass the centre using CSS scroll-driven animation, which
// runs on the GPU. Browsers without it still get the tilted 3D look.
export default function ExploreScroll({ places }) {
  const rail = useRef(null);
  // Swing each card in 3D as it passes the centre of the rail. One handler,
  // throttled to one run per frame, writing transforms only (no layout work).
  useEffect(() => {
    const el = rail.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      const cards = el.querySelectorAll('.x3__card');
      const reads = Array.from(cards, (c) => { const r = c.parentNode.getBoundingClientRect(); return (r.left + r.width / 2 - mid) / r.width; });
      cards.forEach((c, i) => {
        const d = Math.max(-1.6, Math.min(1.6, reads[i]));
        const a = Math.min(Math.abs(d), 1.2);
        c.style.transform = `rotateY(${(-d * 24).toFixed(1)}deg) scale(${(1 - a * 0.1).toFixed(3)})`;
        c.style.opacity = (1 - Math.min(a, 1) * 0.3).toFixed(2);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [places.length]);

  const go = (dir) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * Math.min(420, el.clientWidth * 0.8), behavior: 'smooth' });
  };
  return (
    <section className="section xs3d" id="explore">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Explore Agra</span>
          <h2 className="title">Places to visit <em>nearby</em></h2>
          <p className="lead">Swipe or use the arrows to explore historic landmarks close to the hostel.</p>
        </Reveal>
      </div>
      <div className="xs3d__stage">
        <div className="xs3d__rail" ref={rail} tabIndex={0} aria-label="Nearby places">
          {places.map((p, i) => (
            <Link key={p.id} to={`/explore/${p.id}`} className="x3">
              <div className="x3__card">
                <img src={p.img} alt={p.name} loading="lazy" decoding="async" width="560" height="720" />
                <span className="x3__shade" />
                <span className="x3__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="badge x3__dist">{p.dist}</span>
                <span className="x3__info">
                  <b>{p.name}</b>
                  <small>{p.desc}</small>
                  <em>Explore &rarr;</em>
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="xs3d__nav container">
          <button type="button" onClick={() => go(-1)} aria-label="Previous">&larr;</button>
          <button type="button" onClick={() => go(1)} aria-label="Next">&rarr;</button>
          <Link to="/explore" className="btn btn-outline">See all places</Link>
        </div>
      </div>
    </section>
  );
}
