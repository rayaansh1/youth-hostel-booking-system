import React from 'react';

// Endless horizontal strip. Content is duplicated so the loop is seamless;
// the duplicate is hidden from screen readers.
export default function Marquee({ items, speed = 45 }) {
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={`${t.label}-${i}`} className="marquee__item">
          <span className="marquee__label">{t.label}</span>
          {t.note && <span className="marquee__note">{t.note}</span>}
          <span className="marquee__dot" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" style={{ '--marquee-speed': `${speed}s` }}>
      <div className="marquee__track">{row(false)}{row(true)}</div>
    </div>
  );
}
