import React from 'react';
import { usePlanner } from '../store/PlannerContext.jsx';
import './itemcard.css';

export default function ItemCard({ item, collection }){
  const { updateQty } = usePlanner();

  return (
    <article className="card">
      <div className="thumb">
        {item.img ? <img src={item.img} alt={item.name} /> : <div className="placeholder">Image</div>}
      </div>

      <div className="info">
        <div className="title">{item.name}</div>
        {item.capacity && <div className="meta">Capacity: {item.capacity}</div>}
        <div className="price">₱{item.price}</div>

        <div className="controls">
          <button onClick={() => updateQty(collection, item.id, -1)} className="qty-btn">-</button>
          <div className="qty-num">{item.qty || 0}</div>
          <button onClick={() => updateQty(collection, item.id, +1)} className="qty-btn orange">+</button>
        </div>
      </div>
    </article>
  );
}