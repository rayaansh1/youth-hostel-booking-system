import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Fade + rise + de-blur as the element scrolls into view.
export default function Reveal({ children, delay = 0, y = 32, as = 'div', className, style, amount = 0.2 }) {
  const reduce = useReducedMotion();
  const Comp = motion[as] || motion.div;
  if (reduce) return <Comp className={className} style={style}>{children}</Comp>;
  return (
    <Comp
      className={className}
      style={style}
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Comp>
  );
}
