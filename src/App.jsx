
import React, { useState } from "react";
import { FaShoppingBasket, FaPlus, FaMinus } from "react-icons/fa";
import "./App.css";


import grandBallroom from "./assets/grand-ballroom.jpg";
import functionHall from "./assets/function-hall.jpg";
import meetingRoom from "./assets/meeting-room.jpg";
import mealsBg from "./assets/meals-bg.jpg";
import addonsBg from "./assets/addons-bg.jpg";
import projectorImg from "./assets/projector.jpg";
import soundSystemImg from "./assets/sound-system.jpg";
import stageLightsImg from "./assets/stage-lights.jpg";

const theme = {
  primary: "#003B95",
  accent: "#FFD437",
  card: "#fff",
  bg: "#F3F6FB",
  shadow: "0 4px 20px rgba(0,0,0,0.12)",
};


const buttonStyle = {
  width: "100%",
  maxWidth: 300,
  padding: "16px 0",
  borderRadius: 12,
  fontWeight: 700,
  fontSize: 18,
  cursor: "pointer",
  border: "none",
  display: "block",
  margin: "0 auto",
};


const venues = [
  { id: 1, name: "Grand Ballroom", price: 15000, img: grandBallroom },
  { id: 2, name: "Function Hall", price: 9000, img: functionHall },
  { id: 3, name: "Meeting Room", price: 4000, img: meetingRoom },
];

const mealsData = [
  { id: 1, name: "Lunch Set A", description: "Grilled Chicken, Rice, Salad, Dessert (Per person)", price: 250 },
  { id: 2, name: "Lunch Set B", description: "Beef Steak, Rice, Vegetable, Dessert (Per person)", price: 300 },
  { id: 3, name: "Buffet", description: "Unlimited dishes including appetizers, main courses, desserts (Per person)", price: 450 },
];

const addonsData = [
  { id: 1, name: "Projector", price: 800, img: projectorImg },
  { id: 2, name: "Sound System", price: 1200, img: soundSystemImg },
  { id: 3, name: "Stage Lights", price: 700, img: stageLightsImg },
];


function Header({ toggleCart, cartCount }) {
  return (
    <header
      style={{
        background: theme.primary,
        color: "white",
        padding: "15px 25px",
        fontSize: 26,
        fontWeight: 800,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: theme.shadow,
      }}
    >
      Conference Planner
      <div style={{ position: "relative", cursor: "pointer" }} onClick={toggleCart}>
        <FaShoppingBasket size={28} />
        {cartCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: -8,
              right: -8,
              background: "red",
              color: "white",
              borderRadius: "50%",
              width: 20,
              height: 20,
              fontSize: 12,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: 700,
            }}
          >
            {cartCount}
          </span>
        )}
      </div>
    </header>
  );
}


function Landing({ setStep }) {
  return (
    <div
      style={{
        background: theme.primary,
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 20,
      }}
    >
      <h1 style={{ fontSize: 48, fontWeight: 900, marginBottom: 10 }}>
        Seamless Event Planning
      </h1>
      <p style={{ fontSize: 20, opacity: 0.9, maxWidth: 600 }}>
        Book your ideal conference effortlessly. Choose your venue, catering packages, and additional equipment. Manage your selections in real-time, and receive a digital receipt instantly.
      </p>
      <button
        onClick={() => setStep(1)}
        style={{
          ...buttonStyle,
          marginTop: 35,
          background: theme.accent,
          color: theme.primary,
          fontSize: 20,
        }}
      >
        Start Booking
      </button>
    </div>
  );
}


function Cart({ cartItems, setCartItems, closeCart, openSummary }) {
  function changeQuantity(item, delta) {
    const newCart = cartItems.map((ci) =>
      ci.id === item.id && ci.type === item.type ? { ...ci, qty: Math.max(1, ci.qty + delta) } : ci
    );
    setCartItems(newCart);
  }

  const total = cartItems.reduce((acc, i) => acc + i.price * i.qty, 0);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: 350,
        height: "100vh",
        background: theme.bg,
        boxShadow: "-4px 0 20px rgba(0,0,0,0.15)",
        padding: 25,
        overflowY: "auto",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ fontSize: 24, fontWeight: 800, color: theme.primary, marginBottom: 20 }}>Cart</h2>
      <div style={{ flex: 1 }}>
        {cartItems.length === 0 && <p>No items yet</p>}
        {cartItems.map((item) => (
          <div
            key={item.id + item.type}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 15,
              background: theme.card,
              padding: 10,
              borderRadius: 10,
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{item.name}</div>
              <div>₱ {item.price} x {item.qty}</div>
            </div>
            <div style={{ display: "flex", gap: 5 }}>
              <button
                onClick={() => changeQuantity(item, 1)}
                style={{
                  padding: "5px 10px",
                  borderRadius: 6,
                  border: "none",
                  background: theme.primary,
                  color: "white",
                  cursor: "pointer",
                }}
              >
                <FaPlus />
              </button>
              <button
                onClick={() => changeQuantity(item, -1)}
                style={{
                  padding: "5px 10px",
                  borderRadius: 6,
                  border: "none",
                  background: theme.primary,
                  color: "white",
                  cursor: "pointer",
                }}
              >
                <FaMinus />
              </button>
            </div>
          </div>
        ))}
      </div>
      {cartItems.length > 0 && (
        <div>
          <h3 style={{ marginTop: 20 }}>Total: ₱{total.toLocaleString()}</h3>
          <button
            onClick={openSummary}
            style={{ ...buttonStyle, marginTop: 10, background: theme.accent, color: theme.primary }}
          >
            Review Summary
          </button>
          <button
            onClick={closeCart}
            style={{ ...buttonStyle, marginTop: 10, background: theme.primary, color: "white" }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}


function Venue({ setStep, cartItems, setCartItems }) {
  function addVenue(v) {
    const exists = cartItems.find((i) => i.type === "venue");
    let newCart;
    if (exists) {
      newCart = cartItems.map((i) => (i.type === "venue" ? { ...v, type: "venue", qty: 1 } : i));
    } else {
      newCart = [...cartItems, { ...v, type: "venue", qty: 1 }];
    }
    setCartItems(newCart);
    setStep(2);
  }

  return (
    <div
      style={{
        padding: 25,
        minHeight: "100vh",
        backgroundImage: `url(${grandBallroom})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.card, marginBottom: 20 }}>Select a Venue</h2>
      <div style={{ display: "grid", gap: 25, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {venues.map((v) => (
          <div
            key={v.id}
            onClick={() => addVenue(v)}
            style={{
              background: theme.card,
              borderRadius: 14,
              boxShadow: theme.shadow,
              overflow: "hidden",
              cursor: "pointer",
              transition: "0.25s",
            }}
          >
            <img src={v.img} style={{ width: "100%", height: 180, objectFit: "cover" }} />
            <div style={{ padding: 15 }}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{v.name}</div>
              <div style={{ marginTop: 8, color: theme.primary, fontWeight: 600 }}>
                ₱ {v.price.toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function Meals({ setStep, cartItems, setCartItems }) {
  function toggleMeal(m) {
    const exists = cartItems.find((i) => i.id === m.id && i.type === "meal");
    if (exists) {
      setCartItems(cartItems.filter((i) => !(i.id === m.id && i.type === "meal")));
    } else {
      setCartItems([...cartItems, { ...m, type: "meal", qty: 1 }]);
    }
  }

  return (
    <div
      style={{
        padding: 25,
        minHeight: "100vh",
        backgroundImage: `url(${mealsBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.card, marginBottom: 20 }}>Select Meal Packages</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
        {mealsData.map((m) => {
          const selected = cartItems.find((i) => i.id === m.id && i.type === "meal");
          return (
            <div
              key={m.id}
              style={{
                background: theme.card,
                borderRadius: 14,
                boxShadow: theme.shadow,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{m.name}</div>
                <p style={{ color: "#555", margin: "8px 0" }}>{m.description}</p>
                <div style={{ color: theme.primary, fontWeight: 700 }}>₱ {m.price}</div>
              </div>
              <button
                onClick={() => toggleMeal(m)}
                style={{
                  ...buttonStyle,
                  marginTop: 15,
                  background: selected ? theme.primary : theme.accent,
                  color: selected ? "white" : theme.primary,
                }}
              >
                {selected ? "Remove" : "Add"}
              </button>
            </div>
          );
        })}
      </div>
      <button
        onClick={() => setStep(3)}
        style={{ ...buttonStyle, marginTop: 25, background: theme.primary, color: "white" }}
      >
        Continue
      </button>
    </div>
  );
}


function AddOns({ setStep, cartItems, setCartItems }) {
  function toggleAddon(a) {
    const exists = cartItems.find((i) => i.id === a.id && i.type === "addon");
    if (exists) {
      setCartItems(cartItems.filter((i) => !(i.id === a.id && i.type === "addon")));
    } else {
      setCartItems([...cartItems, { ...a, type: "addon", qty: 1 }]);
    }
  }

  return (
    <div
      style={{
        padding: 25,
        minHeight: "100vh",
        backgroundImage: `url(${addonsBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.card, marginBottom: 20 }}>Additional Equipment</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
        {addonsData.map((a) => {
          const selected = cartItems.find((i) => i.id === a.id && i.type === "addon");
          return (
            <div
              key={a.id}
              style={{
                background: theme.card,
                borderRadius: 14,
                boxShadow: theme.shadow,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 10,
                textAlign: "center",
              }}
            >
              <img src={a.img} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 10 }} />
              <div style={{ fontWeight: 700, fontSize: 18, marginTop: 10 }}>{a.name}</div>
              <div style={{ color: theme.primary, margin: "10px 0", fontWeight: 700 }}>₱ {a.price}</div>
              <button
                onClick={() => toggleAddon(a)}
                style={{
                  ...buttonStyle,
                  padding: "8px 0",
                  marginBottom: 5,
                  background: selected ? theme.primary : theme.accent,
                  color: selected ? "white" : theme.primary,
                }}
              >
                {selected ? "Remove" : "Add"}
              </button>
            </div>
          );
        })}
      </div>
      <button
        onClick={() => setStep(4)}
        style={{ ...buttonStyle, marginTop: 25, background: theme.primary, color: "white" }}
      >
        Review Summary
      </button>
    </div>
  );
}

function Summary({ cartItems, setStep, setCartItems, transaction, setTransaction }) {
  const total = cartItems.reduce((a, i) => a + i.price * i.qty, 0);

  function confirmCheckout() {
    if (cartItems.length === 0) return;

    const newTransaction = {
      id: "TX" + Math.floor(Math.random() * 1000000),
      date: new Date().toLocaleString(),
      items: cartItems,
      total: total,
    };

    setTransaction(newTransaction);
    setCartItems([]); 
  }

  return (
    <div style={{ padding: 30, display: "flex", justifyContent: "center" }}>
      {!transaction ? (
        <div style={{ maxWidth: 800, width: "100%" }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.primary, marginBottom: 20 }}>Review Summary</h2>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 25 }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
                <th style={{ padding: 10 }}>Name</th>
                <th style={{ padding: 10 }}>Unit Cost</th>
                <th style={{ padding: 10 }}>Quantity</th>
                <th style={{ padding: 10 }}>Total Cost</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id + item.type} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: 10 }}>{item.name}</td>
                  <td style={{ padding: 10 }}>₱{item.price.toLocaleString()}</td>
                  <td style={{ padding: 10 }}>{item.qty}</td>
                  <td style={{ padding: 10 }}>₱{(item.price * item.qty).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: theme.primary }}>
            Total: ₱{total.toLocaleString()}
          </h2>
          <button
            onClick={confirmCheckout}
            style={{ ...buttonStyle, marginTop: 35, background: theme.accent, color: theme.primary }}
          >
            Confirm Checkout
          </button>
        </div>
      ) : (
        <div style={{ maxWidth: 600, width: "100%" }}>
          <div style={{ padding: 30, borderRadius: 14, boxShadow: theme.shadow, background: "#fff", border: "1px solid #ddd" }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: theme.primary, textAlign: "center", marginBottom: 15 }}>
              Order Confirmed!
            </h2>
            <p style={{ textAlign: "center", color: "#555", marginBottom: 25 }}>Transaction ID: <b>{transaction.id}</b></p>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20 }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
                  <th style={{ padding: 10 }}>Name</th>
                  <th style={{ padding: 10 }}>Unit Cost</th>
                  <th style={{ padding: 10 }}>Qty</th>
                  <th style={{ padding: 10 }}>Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {transaction.items.map((item) => (
                  <tr key={item.id + item.type} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: 10 }}>{item.name}</td>
                    <td style={{ padding: 10 }}>₱{item.price.toLocaleString()}</td>
                    <td style={{ padding: 10 }}>{item.qty}</td>
                    <td style={{ padding: 10 }}>₱{(item.price * item.qty).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: theme.primary, textAlign: "right" }}>
              Total: ₱{transaction.total.toLocaleString()}
            </h2>
            <p style={{ color: "green", fontWeight: 700, textAlign: "center", marginTop: 15 }}>
              Your order was successfully placed!
            </p>
            <button
              onClick={() => {
                setStep(0);
                setTransaction(null);
              }}
              style={{ ...buttonStyle, marginTop: 20, background: theme.accent, color: theme.primary }}
            >
              Start New Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


export default function App() {
  const [step, setStep] = useState(0);
  const [cartVisible, setCartVisible] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [transaction, setTransaction] = useState(null);

  const toggleCart = () => setCartVisible(!cartVisible);

  const openSummary = () => {
    setStep(4);
    setCartVisible(false);
  };

  return (
    <div>
      <Header toggleCart={toggleCart} cartCount={cartItems.length} />

      {step === 0 && <Landing setStep={setStep} />}
      {step === 1 && <Venue setStep={setStep} cartItems={cartItems} setCartItems={setCartItems} />}
      {step === 2 && <Meals setStep={setStep} cartItems={cartItems} setCartItems={setCartItems} />}
      {step === 3 && <AddOns setStep={setStep} cartItems={cartItems} setCartItems={setCartItems} />}
      {step === 4 && (
        <Summary
          cartItems={cartItems}
          setStep={setStep}
          setCartItems={setCartItems}
          transaction={transaction}
          setTransaction={setTransaction}
        />
      )}

      {cartVisible && (
        <Cart
          cartItems={cartItems}
          setCartItems={setCartItems}
          closeCart={toggleCart}
          openSummary={openSummary}
        />
      )}
    </div>
  );
}
