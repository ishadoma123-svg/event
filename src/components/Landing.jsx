// components/Landing.jsx
import "./landing.css";
import Header from "./Header";

export default function Landing() {

  return (
    <>
      <Header />

      <section className="landing-container">
        <div className="landing-text">
          <h1>Conference Expense Planner</h1>
          <h2>Plan your event effortlessly.</h2>

          <p>
            Simplify budgeting for conferences. Choose rooms, add-ons, meals, 
            and view complete pricing instantly.
          </p>

          <button className="start-btn">Get Started</button>
        </div>

        <div className="landing-img-wrapper">
          <img 
            src="/assets/landing-img.jpg" 
            alt="People planning" 
            className="landing-img"
          />
        </div>
      </section>
    </>
  );
}
