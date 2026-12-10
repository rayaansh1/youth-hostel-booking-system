import React from 'react';
import { Link } from 'react-router-dom';
import { isNightly, minPrice, quote } from '../data/rooms';
import { formatINR } from '../utils/dates';

// `search` is the URL query string carrying dates/guests so the booking
// form opens pre-filled.
export default function RoomCard({ product, nights = 0, search = '' }) {
  const multi = product.plans.length > 1;
  const nightly = isNightly(product);
  const from = minPrice(product);
  const cheapestPlan = product.plans.find((p) => p.price === from);
  const total = nightly && nights > 0 ? quote(product, cheapestPlan.id, nights).total : null;

  return (
    <article className="room-card reveal">
      <div className="room-card__media">
        <img src={product.img} alt={product.name} loading="lazy" width="600" height="450" />
        <span className="badge">{product.tag}</span>
      </div>
      <div className="room-card__body">
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <div className="room-card__tags">
          {product.amenities.slice(0, 4).map((a) => <span key={a} className="tag">{a}</span>)}
        </div>

        {multi && (
          <div className="plan-list">
            {product.plans.map((p) => (
              <div key={p.id}><span>{p.label}</span><b>{formatINR(p.price)}</b></div>
            ))}
          </div>
        )}

        <div className="room-card__foot">
          <div className="price">
            <small>{multi ? 'Starting from' : nightly ? 'Per night' : cheapestPlan.label}</small>
            <strong>{formatINR(from)}</strong>
            {nightly && <span>/ night</span>}
            {total && <div className="price__total">{formatINR(total)} for {nights} night{nights > 1 ? 's' : ''}</div>}
          </div>
          <Link to={`/book/${product.id}${search}`} className="btn btn-gold" aria-label={`Reserve ${product.name}`}>Reserve</Link>
        </div>
      </div>
    </article>
  );
}
