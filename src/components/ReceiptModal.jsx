// src/components/ReceiptModal.jsx
import React, { useRef } from "react";
import { usePlanner } from "../store/PlannerContext";
import "./SummaryModal.css";

export default function ReceiptModal() {
  const { receiptData, isReceiptOpen, closeReceipt } = usePlanner();
  const receiptRef = useRef();

  if (!isReceiptOpen || !receiptData) return null;

  const { rows, totalCost, date } = receiptData;

  const handlePrint = () => {
    const printContents = receiptRef.current.innerHTML;
    const newWindow = window.open("", "_blank", "width=600,height=700");
    newWindow.document.write(`
      <html>
        <head>
          <title>Receipt</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; font-size: 14px; }
            h2 { text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #333; padding: 5px; text-align: center; }
            th { background: #f0f0f0; }
            .total { font-weight: bold; margin-top: 10px; text-align: right; }
          </style>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `);
    newWindow.document.close();
    newWindow.focus();
    newWindow.print();
    newWindow.close();
  };

  return (
    <div className="summary-overlay">
      <div className="summary-modal compact" ref={receiptRef}>
        <h2>Receipt</h2>
        <p style={{ textAlign: "center", fontSize: "0.9rem" }}>Date: {date.toLocaleString()}</p>

        {rows.length === 0 ? (
          <p style={{ textAlign: "center" }}>No items in the cart.</p>
        ) : (
          <table className="summary-table compact">
            <thead>
              <tr>
                <th>Name</th>
                <th>Unit</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td>{row.name}</td>
                  <td>₱{row.unit.toLocaleString()}</td>
                  <td>{row.qty}</td>
                  <td>₱{row.total.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h3 className="total">Total: ₱{totalCost.toLocaleString()}</h3>

        <div style={{ display: "flex", gap: "10px", marginTop: "15px", justifyContent: "center" }}>
          <button className="close-btn" onClick={closeReceipt}>Close</button>
          <button className="place-order-btn" onClick={handlePrint}>Print / Download</button>
        </div>
      </div>
    </div>
  );
}
