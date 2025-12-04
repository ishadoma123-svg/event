// components/Header.jsx
import "./header.css";

export default function Header() {
  return (
    <nav className="nav">
      <div className="logo">BudgetEase</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Rooms</li>
        <li>Add-ons</li>
        <li>Meals</li>
        <li>About</li>
      </ul>

      <button className="signup-btn">Get Started</button>
    </nav>
  );
}
