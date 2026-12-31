import emblem from '../../assets/images/emblem.png';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Aurora from '../motion/Aurora';
import Magnetic from '../motion/Magnetic';

import slide1 from '../../assets/images/slide1.jpeg';
import slide2 from '../../assets/images/slide2.jpeg';
import slide3 from '../../assets/images/slide3.jpeg';

import { HERO_EXTRA } from '../../data/photoFolders';


const CHIPS = [
  { icon: '📍', top: 'Agra, Uttar Pradesh', sub: 'MG Road' },
  { icon: '🎓', top: '₹200 / night', sub: 'Student dormitory' },
  { icon: '🔒', top: '24/7 CCTV', sub: 'Safe and secure' },
];


// Large 3D photo deck: the front photo faces you, the others sit behind it at
// an angle and swing forward in turn. Transform and opacity only, so it stays smooth.
function PhotoDeck() {
  const reduce = useReducedMotion();
  const photos = [...HERO_EXTRA, slide1, slide2, slide3].slice(0, 5);
  const n = photos.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce || paused || n < 2) return undefined;
    const t = setInterval(() => setActive((v) => (v + 1) % n), 4200);
    return () => clearInterval(t);
  }, [reduce, paused, n]);
  const half = Math.floor(n / 2);
  return (
    <div className="deck3d" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {photos.map((src, i) => {
        const d = ((i - active + n + half) % n) - half;
        return (
          <button
            type="button"
            key={src + i}
            className="deck3d__card"
            data-d={Math.abs(d) > 2 ? 'x' : d}
            onClick={() => setActive(i)}
            aria-label={`Show hostel photo ${i + 1}`}
            tabIndex={d === 0 ? -1 : 0}
          >
            <img src={src} alt={d === 0 ? 'Youth Hostel Agra building' : ''} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" draggable="false" />
          </button>
        );
      })}
      <div className="deck3d__dots" aria-hidden="true">
        {photos.map((_, i) => <span key={i} className={i === active ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}

// Text slides up out of a hidden strip.
function Line({ children, delay = 0, reduce }) {
  return (
    <span className="mask">
      <motion.span
        className="mask__in"
        initial={reduce ? false : { y: '115%', rotate: 3 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 1.05, delay, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay, y = 20) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] },
  });

  return (
    <section className="cine" aria-label="Welcome to Youth Hostel Agra">
      <Aurora />
      <div className="cine__grid-bg" aria-hidden="true" />

      <div className="container cine__inner">
        <div className="cine__copy">
          <motion.div className="ministry" {...fade(0.05, 16)}>
            <img className="ministry__logo" src={emblem} alt="Emblem of India" width="44" height="52" />
            <div className="ministry__txt">
              <b>Ministry of Youth Affairs &amp; Sports</b>
              <span>Government of India · <span lang="hi">युवा कार्यक्रम एवं खेल मंत्रालय</span></span>
            </div>
          </motion.div>

          <h1 className="cine__title">
            <Line reduce={reduce} delay={0.2}>Youth Hostel</Line>
            <Line reduce={reduce} delay={0.35}><em>Agra</em></Line>
          </h1>

          <motion.p className="cine__sub" {...fade(0.6)}>
            Affordable, safe and government-approved accommodation in the heart of Agra.
            Dormitory beds for students from ₹200 a night. Book directly with the hostel.
          </motion.p>

          <motion.div className="cine__actions" {...fade(0.75)}>
            <Magnetic><Link to="/rooms" className="btn btn-primary btn-lg">Book your stay</Link></Magnetic>
            <Magnetic><a href="#host" className="btn btn-outline btn-lg">Our Office</a></Magnetic>
          </motion.div>
        </div>

        <motion.div className="cine__stage" {...fade(0.4, 30)}>
          <PhotoDeck />
          {CHIPS.map((c) => (
            <div key={c.top} className="stage-chip" aria-hidden="true">
              <span style={{ fontSize: 20 }}>{c.icon}</span>
              <span><b>{c.top}</b>{c.sub}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
