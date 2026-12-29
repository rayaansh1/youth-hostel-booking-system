import React from 'react';
import { Link } from 'react-router-dom';
import PhotoCarousel from './PhotoCarousel';
import TiltCard from './motion/TiltCard';
import Reveal from './motion/Reveal';
import { isNightly, minPrice, quote } from '../data/rooms';
import { formatINR } from '../utils/dates';

// `search` is the URL query string carrying dates/guests so the booking
// form opens pre-filled.
export default function RoomCard({ product, nights = 0, guests = 1, search = '' }) {
  const multi = product.plans.length > 1;
  const nightly = isNightly(product);
  const from = minPrice(product);
  const cheapest = product.plans.find((p) => p.price === from);
  const total = nightly && nights > 0 && !multi
    ? quote(product, cheapest.id, { nights, guests }).total
    : null;

  return (
    <Reveal className="tiltwrap">
      <TiltCard max={3} style={{ height: '100%' }}>
        <article className="room-card">
          <div className="room-card__media">
            <PhotoCarousel photos={product.photos} alt={product.name} />
            <span className="badge">{product.tag}</span>
          </div>
          <div className="room-card__body">
            <h3>{product.name}</h3>
            {product.facts && <div className="room-card__facts">{product.facts.map((f) => <span key={f}>{f}</span>)}</div>}
            <p>{product.desc}</p>
            <div className="room-card__tags">
              {product.amenities.slice(0, 5).map((a) => <span key={a} className="tag">{a}</span>)}
            </div>

            {multi && (
              <div className="plan-list">
                {product.plans.map((p) => (
                  <div key={p.id}><span>{p.label}</span><b>{formatINR(p.price)}</b></div>
                ))}
              </div>
            )}
            {product.note && <div className="room-card__note">{product.note}</div>}

            <div className="room-card__foot">
              <div className="price">
                <small>{multi ? 'Starting from' : 'Price'}</small>
                <strong>{formatINR(from)}</strong>
                <span>{product.unit}</span>
                {total && <div className="price__total">{formatINR(total)} for {nights} night{nights > 1 ? 's' : ''}</div>}
              </div>
              <Link to={`/book/${product.id}${search}`} className="btn btn-primary" aria-label={`Reserve ${product.name}`}>Reserve</Link>
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}
