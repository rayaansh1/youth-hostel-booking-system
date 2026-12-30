import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import SearchBar from '../SearchBar';
import Aurora from '../motion/Aurora';
import Magnetic from '../motion/Magnetic';

import slide1 from '../../assets/images/slide1.jpeg';
import slide2 from '../../assets/images/slide2.jpeg';
import slide3 from '../../assets/images/slide3.jpeg';

import { HERO_EXTRA } from '../../data/photoFolders';

const Scene3D = lazy(() => import('./Scene3D'));

const CHIPS = [
  { icon: '📍', top: 'Agra, Uttar Pradesh', sub: 'MG Road' },
  { icon: '🎓', top: '₹200 / night', sub: 'Student dormitory' },
  { icon: '🔒', top: '24/7 CCTV', sub: 'Safe and secure' },
];

// Only run the 3D scene on capable desktop-class devices.
function can3D() {
  try {
    if (typeof window === 'undefined') return false;
    if (!window.matchMedia('(min-width: 1000px)').matches) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const nav = window.navigator;
    if (nav.connection && nav.connection.saveData) return false;
    if (nav.hardwareConcurrency && nav.hardwareConcurrency < 4) return false;
    if (nav.deviceMemory && nav.deviceMemory < 4) return false;
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) {
    return false;
  }
}

class StageBoundary extends Component {
  constructor(p) { super(p); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function PhotoStack() {
  const reduce = useReducedMotion();
  const photos = [...HERO_EXTRA, slide1, slide2, slide3];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce || photos.length < 2) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % photos.length), 5000);
    return () => clearInterval(t);
  }, [reduce, photos.length]);
  return (
    <div className="stage-fallback" aria-hidden="true">
      {photos.map((src, k) => (
        <div key={src + k} className="stage-fallback__card" style={{ opacity: k === i ? 1 : 0 }}>
          <img src={src} alt="" loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
        </div>
      ))}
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
  const [use3D, setUse3D] = useState(false);
  useEffect(() => { setUse3D(can3D()); }, []);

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
          {use3D ? (
            <StageBoundary fallback={<PhotoStack />}>
              <Suspense fallback={<PhotoStack />}><Scene3D /></Suspense>
            </StageBoundary>
          ) : (
            <PhotoStack />
          )}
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
