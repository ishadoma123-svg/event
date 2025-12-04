import React, { useState, useEffect } from "react";
import "./addons.css";
import { addons } from "../data/addons";
import { usePlanner } from "../store/PlannerContext";
import { useNavigate } from "react-router-dom";

export default function AddOns() {
  const navigate = useNavigate();
  const { selectedAddOns, setSelectedAddOns } = usePlanner();

  // Initialize quantities from context
  const [quantities, setQuantities] = useState(
    addons.reduce((acc, a) => {
      acc[a.id] = selectedAddOns.find((s) => s.id === a.id)?.quantity || 0;
      return acc;
    }, {})
  );

  // Sync context whenever quantities change
  useEffect(() => {
    const updated = addons
      .filter((a) => quantities[a.id] > 0)
      .map((a) => ({
        ...a,
        quantity: quantities[a.id],
        total: a.price * quantities[a.id],
      }));
    setSelectedAddOns(updated);
  }, [quantities, setSelectedAddOns]);

  const handleIncrement = (id) =>
    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));

  const handleDecrement = (id) =>
    setQuantities((prev) => ({ ...prev, [id]: prev[id] > 0 ? prev[id] - 1 : 0 }));

  const totalCost = addons.reduce(
    (sum, a) => sum + a.price * quantities[a.id],
    0
  );

  return (
    <div className="addons-container">
      <h2 className="page-title title-box">Add-Ons Selection</h2>

      <div className="addons-grid">
        {addons.map((a) => (
          <div
            key={a.id}
            className={`addon-card ${quantities[a.id] > 0 ? "selected" : ""}`}
          >
            <img src={a.image} alt={a.name} className="addon-img" />
            <div className="addon-body">
              <h4>{a.name}</h4>
              <p className="muted">{a.description}</p>
              <p className="addon-meta">
                Price: <strong>₱{a.price}</strong>
              </p>

              <div className="qty-controls">
                <button onClick={() => handleDecrement(a.id)}>–</button>
                <span>{quantities[a.id]}</span>
                <button onClick={() => handleIncrement(a.id)}>+</button>
              </div>

              <p className="addon-total">
                Total: <strong>₱{a.price * quantities[a.id]}</strong>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-summary">
        <h3>Total Add-Ons Cost: ₱{totalCost}</h3>
        <button
          className="next-btn"
          onClick={() => navigate("/meals")}
          disabled={totalCost === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}