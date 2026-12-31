import React from 'react';

// Slow-drifting blurred colour glows plus fine film grain. Pure CSS, so it
// costs almost nothing, and it stops moving for reduced-motion users.
export default function Aurora({ intense = false }) {
  return (
    <div className={`aurora${intense ? ' aurora--intense' : ''}`} aria-hidden="true">
      <span className="aurora__blob aurora__blob--a" />
      <span className="aurora__blob aurora__blob--b" />
      <span className="aurora__blob aurora__blob--c" />
      <span className="aurora__grain" />
    </div>
  );
}
