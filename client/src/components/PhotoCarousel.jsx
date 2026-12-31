import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';

// Auto-sliding photo carousel: swipe or drag, arrows, dots, pauses on hover
// and when off-screen. With one photo it simply shows the photo.
export default function PhotoCarousel({ photos, alt, interval = 4200, wide = false, className = '' }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const [[index, dir], setState] = useState([0, 1]);
  const [hover, setHover] = useState(false);
  const count = photos.length;

  const go = (step) => setState(([i]) => [(i + step + count) % count, step]);
  const goTo = (n) => setState(([i]) => [n, n >= i ? 1 : -1]);

  useEffect(() => {
    if (count < 2 || reduce || hover || !inView) return undefined;
    const t = setInterval(() => go(1), interval);
    return () => clearInterval(t);
  }, [count, reduce, hover, inView, interval]);

  // warm the cache with the next photo so slides never wait on the network
  useEffect(() => {
    if (count < 2 || !inView) return;
    const im = new Image();
    im.src = photos[(index + 1) % count];
  }, [index, count, inView, photos]);

  const variants = {
    enter: (d) => ({ x: reduce ? 0 : `${d * 100}%`, opacity: reduce ? 0 : 1, scale: 1.02 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d) => ({ x: reduce ? 0 : `${d * -35}%`, opacity: 0, scale: 0.98 }),
  };

  return (
    <div
      ref={ref}
      className={`pc${wide ? ' pc--wide' : ''} ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${alt}, ${count} photo${count > 1 ? 's' : ''}`}
    >
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.img
          key={index}
          src={photos[index]}
          alt={`${alt}, photo ${index + 1} of ${count}`}
          className="pc__slide"
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          draggable={false}
          decoding="async"
          drag={count > 1 ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50) go(1);
            else if (info.offset.x > 50) go(-1);
          }}
        />
      </AnimatePresence>
      <span className="pc__shade" />

      {count > 1 && (
        <>
          <button type="button" className="pc__btn pc__btn--prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
          <button type="button" className="pc__btn pc__btn--next" onClick={() => go(1)} aria-label="Next photo">›</button>
          <div className="pc__dots">
            {photos.map((_, i) => (
              <button key={i} type="button" className={`pc__dot${i === index ? ' is-active' : ''}`} onClick={() => goTo(i)} aria-label={`Show photo ${i + 1}`} aria-current={i === index} />
            ))}
          </div>
          <span className="pc__count" aria-hidden="true">{index + 1} / {count}</span>
        </>
      )}
    </div>
  );
}
