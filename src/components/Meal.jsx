// src/components/MealSelection.jsx
import React, { useState, useEffect } from "react";
import { meals } from "../data/meals";
import { usePlanner } from "../store/PlannerContext";
import { useNavigate } from "react-router-dom";
import "./meals.css";

export default function MealSelection() {
  const navigate = useNavigate();
  const { selectedMeals, setSelectedMeals } = usePlanner();

  const [people, setPeople] = useState(1);
  const [selectedMealsIds, setSelectedMealsIds] = useState(
    selectedMeals.map((m) => m.id)
  );

  // Sync context whenever selection or people changes
  useEffect(() => {
    const updated = meals
      .filter((meal) => selectedMealsIds.includes(meal.id))
      .map((meal) => ({
        ...meal,
        quantity: people,               // number of people
        totalCost: meal.price * people, // total cost for summary
      }));
    setSelectedMeals(updated);
  }, [selectedMealsIds, people, setSelectedMeals]);

  const handleCheckbox = (id) => {
    setSelectedMealsIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const totalCost = selectedMeals.reduce(
    (sum, meal) => sum + (meal.totalCost || 0),
    0
  );

  return (
    <div className="meals-container">
      <h2 className="page-title title-box">Meal Selection</h2>

      <div className="people-count">
        <label>Number of People: </label>
        <input
          type="number"
          min="1"
          value={people}
          onChange={(e) => setPeople(Number(e.target.value))}
        />
      </div>

      <div className="meals-grid">
        {meals.map((meal) => (
          <div
            key={meal.id}
            className={`meal-card ${
              selectedMealsIds.includes(meal.id) ? "selected" : ""
            }`}
          >
            <h4>{meal.name}</h4>
            {meal.description && <p className="muted">{meal.description}</p>}
            <p className="meal-meta">Unit Cost: ₱{meal.price.toFixed(2)}</p>

            <label>
              <input
                type="checkbox"
                checked={selectedMealsIds.includes(meal.id)}
                onChange={() => handleCheckbox(meal.id)}
              />
              Select
            </label>

            {selectedMealsIds.includes(meal.id) && (
              <>
                <p className="meal-meta">Quantity: {people}</p>
                <p className="meal-total">
                  Total: ₱{(meal.price * people).toFixed(2)}
                </p>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="bottom-summary">
        <h3>Total Meals Cost: ₱{totalCost.toFixed(2)}</h3>
        <button
          className="next-btn"
          onClick={() => navigate("/summary")}
          disabled={selectedMealsIds.length === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}