import React from "react";
import { usePlanner } from "../store/PlannerContext";
import ReceiptModal from "./ReceiptModal";
import "./SummaryModal.css";

export default function SummaryModal() {
  const {
    selectedRoom,
    selectedVenue,
    selectedAddOns,
    selectedMeals,
    isCartOpen,
    openCart,
    closeCart,
    updateQuantity,
    removeItem,
    placeOrder
  } = usePlanner();

  const rows = [];
  if (selectedRoom) rows.push({ type: "room", name: selectedRoom.name, unit: selectedRoom.price, qty: 1, total: selectedRoom.price });
  if (selectedVenue) rows.push({ type: "venue", name: selectedVenue.name, unit: selectedVenue.price, qty: 1, total: selectedVenue.price });
  selectedAddOns.forEach(item => rows.push({ type: "addon", name: item.name, unit: item.price, qty: item.quantity, total: item.price * item.quantity }));
  selectedMeals.forEach(item => rows.push({ type: "meal", name: item.name, unit: item.price, qty: item.quantity, total: item.totalCost || item.price * item.quantity }));

  const itemsCount = rows.reduce((sum, r) => sum + r.qty, 0);

  if (itemsCount > 0 && !isCartOpen) {
    return (
      <div className="floating-basket" onClick={openCart}>
        🧺 <span className="basket-count">{itemsCount}</span>
      </div>
    );
  }

  if (!isCartOpen) return null;

  return (
    <>
      <div className="summary-overlay">
        <div className="summary-modal compact">
          <h2>Your Cart</h2>
          {rows.length === 0 ? (
            <p style={{ textAlign: "center" }}>Cart is empty!</p>
          ) : (
            <>
              <table className="summary-table compact">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Unit</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={i}>
                      <td>{row.name}</td>
                      <td>₱{row.unit.toLocaleString()}</td>
                      <td>
                        {row.type === "addon" || row.type === "meal" ? (
                          <div className="qty-buttons">
                            <button onClick={() => updateQuantity(row.type, row.name, row.qty - 1)}>-</button>
                            {row.qty}
                            <button onClick={() => updateQuantity(row.type, row.name, row.qty + 1)}>+</button>
                          </div>
                        ) : row.qty}
                      </td>
                      <td>₱{row.total.toLocaleString()}</td>
                      <td>
                        {row.type === "addon" || row.type === "meal" ? (
                          <button className="remove-btn" onClick={() => removeItem(row.type, row.name)}>Remove</button>
                        ) : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
            <button className="close-btn" onClick={closeCart}>Close</button>
            {rows.length > 0 && <button className="place-order-btn" onClick={placeOrder}>Place Order</button>}
          </div>
        </div>
      </div>

      <ReceiptModal />
    </>
  );
}
