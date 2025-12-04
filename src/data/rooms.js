import aud from "../assets/rooms/room-auditorium.jpg";
import conf from "../assets/rooms/room-conference.jpg";
import pres from "../assets/rooms/room-presentation.jpg";
import large from "../assets/rooms/room-large.jpg";
import small from "../assets/rooms/room-small.jpg";

export const rooms = [
  { id: "auditorium", name: "Auditorium Hall", description: "Capacity 200 — perfect for large presentations.", price: 5500, capacity: 200, image: aud },
  { id: "conference", name: "Conference Room", description: "Capacity 15 — ideal for focused meetings.", price: 1500, capacity: 15, image: conf },
  { id: "presentation", name: "Presentation Room", description: "Capacity 50 — good for demos & workshops.", price: 700, capacity: 50, image: pres },
  { id: "large", name: "Large Meeting Room", description: "Capacity 100 — round tables & booths.", price: 1900, capacity: 100, image: large },
  { id: "small", name: "Small Meeting Room", description: "Capacity 5 — cozy private space.", price: 1100, capacity: 5, image: small },
];
