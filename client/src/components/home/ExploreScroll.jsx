import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// Scroll-driven gallery: on desktop the section "pins" and your vertical
// scroll slides the cards sideways. On phones (or reduced motion) it is a
// normal swipeable row.
function useDesktop() {
  const q = '(min-width: 900px)';
  const [on, setOn] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const h = () => setOn(m.matches);
    m.addEventListener('change', h);
    return () => m.removeEventListener('change', h);
  }, []);
  return on;
}

function Card({ place, index }) {
  return (
    <Link to={`/explore/${place.id}`} className="xcard">
      <img src={place.img} alt={place.name} loading="lazy" />
      <span className="xcard__shade" />
      <span className="xcard__num">{String(index + 1).padStart(2, '0')}</span>
      <span className="badge xcard__dist">{place.dist}</span>
      <span className="xcard__info">
        <b>{place.name}</b>
        <small>{place.desc}</small>
        <em>Explore →</em>
      </span>
    </Link>
  );
}

export default function ExploreScroll({ places }) {
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const pinned = desktop && !reduce;

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    if (!pinned) return undefined;
    const measure = () => {
      const t = trackRef.current;
      if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [pinned, places.length]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="explore"
      ref={sectionRef}
      className={`xscroll${pinned ? ' is-pinned' : ''}`}
      style={pinned ? { height: `calc(${dist}px + 100vh)` } : undefined}
    >
      <div className="xscroll__stick">
        <div className="container xscroll__head">
          <span className="eyebrow">Nearby attractions</span>
          <h2 className="title">Explore <em>Agra</em></h2>
          <p className="lead">The Taj Mahal and the city's best-loved landmarks are a short ride from your bed. {pinned ? 'Keep scrolling →' : 'Swipe →'}</p>
        </div>
        {pinned ? (
          <motion.div className="xscroll__track" ref={trackRef} style={{ x }}>
            {places.map((p, i) => <Card key={p.id} place={p} index={i} />)}
          </motion.div>
        ) : (
          <div className="xscroll__swipe">
            {places.map((p, i) => <Card key={p.id} place={p} index={i} />)}
          </div>
        )}
        {pinned && <div className="xscroll__progress"><motion.span style={{ scaleX: bar }} /></div>}
      </div>
    </section>
  );
}
