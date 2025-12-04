import React from "react";
import rooms from "../data/rooms";
import "../styles/venue.css";

export default function Venue({ onSelectVenue }) {
  return (
    <div className="venue-container">
      {rooms.map((room) => (
        <div className="venue-card" key={room.id}>
          <img src={room.image} alt={room.name} />

          <h3 className="venue-title">{room.name}</h3>
          <p className="venue-capacity">Capacity: {room.capacity} people</p>
          <p className="venue-price">₱{room.price.toLocaleString()}</p>

          <button
            className="venue-btn"
            onClick={() => onSelectVenue(room)}
          >
            Select Venue
          </button>
        </div>
      ))}
    </div>
  );
}