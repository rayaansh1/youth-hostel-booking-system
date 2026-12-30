import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import SearchBar from '../SearchBar';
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


// A slowly turning 3D ring of outside photos of the hostel (CSS 3D only,
// so it is light enough for phones and runs on the GPU).
function PhotoRing() {
  const photos = [...HERO_EXTRA, slide1, slide2, slide3].slice(0, 5);
  const n = photos.length;
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 10 });
  };
  return (
    <div className="ring3d" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })} aria-hidden="true">
      <div className="ring3d__tilt" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
        <div className="ring3d__ring" style={{ '--n': n }}>
          {photos.map((src, i) => (
            <div key={src + i} className="ring3d__item" style={{ '--i': i }}>
              <img src={src} alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
            </div>
          ))}
        </div>
      </div>
      <div className="ring3d__floor" />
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
            <b>Ministry of Youth Affairs &amp; Sports</b>
            <span>Government of India · <span lang="hi">युवा कार्यक्रम एवं खेल मंत्रालय</span></span>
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
          <PhotoRing />
          {CHIPS.map((c) => (
            <div key={c.top} className="stage-chip" aria-hidden="true">
              <span style={{ fontSize: 20 }}>{c.icon}</span>
              <span><b>{c.top}</b>{c.sub}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div className="cine__search container" {...fade(0.95, 40)}>
        <SearchBar variant="glass" />
      </motion.div>
    </section>
  );
}
