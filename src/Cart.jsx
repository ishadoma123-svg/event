import React from 'react';
import { usePlanner } from '../store/PlannerContext.jsx';
import './SummaryModal.css';

export default function Cart(){
  const { state, setView } = usePlanner();
  if(state.view !== 'cart') return null;

  const items = [
    ...state.rooms.filter(i => i.qty > 0).map(i => ({ ...i, type: 'Venue' })),
    ...state.meals.filter(i => i.qty > 0).map(i => ({ ...i, type: 'Meal' })),
    ...state.addons.filter(i => i.qty > 0).map(i => ({ ...i, type: 'Add-on' })),
  ];

  const totals = items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <section className="section cart-section">
      <h2>Cart / Show Details</h2>
      <div className="summary-card">
        <div className="header-row">
          <div>Name</div><div>Unit</div><div>Qty</div><div>Total</div>
        </div>

        {items.length === 0 && <div className="empty">No items yet. Go shop!</div>}

        {items.map(it => (
          <div key={it.id} className="row">
            <div className="col name">{it.name}<span className="type">{it.type}</span></div>
            <div className="col unit">₱{it.price}</div>
            <div className="col qty">{it.qty}</div>
            <div className="col total">₱{it.price * it.qty}</div>
          </div>
        ))}

        <div className="grand">Grand Total: ₱{totals}</div>

        <div className="cart-actions">
          <button className="btn ghost" onClick={() => setView('venue')}>Continue Shopping</button>
          <button className="btn orange">Proceed to Checkout</button>
        </div>
      </div>
    </section>
  );
}