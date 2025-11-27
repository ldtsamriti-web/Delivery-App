import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import "./Screen6.css";
import { useState } from "react";

export default function Screen6() {
  const [selectedSlot, setSelectedSlot] = useState(null);

  const slots = [
    "9:00 AM - 11:00 AM",
    "11:00 AM - 1:00 PM",
    "1:00 PM - 3:00 PM",
    "3:00 PM - 5:00 PM",
    "5:00 PM - 7:00 PM",
  ];

  return (
    <div className="screen6">
      <Header />
      <Sidebar />
      <h2>Select Your Delivery Slot</h2>

      <div className="slot-selection">
        {slots.map((slot, index) => (
          <div
            key={index}
            className={`slot-card ${selectedSlot === slot ? "selected" : ""}`}
            onClick={() => setSelectedSlot(slot)}
          >
            {slot}
          </div>
        ))}
      </div>

      <button className="confirm-btn" disabled={!selectedSlot}>
        Confirm Slot
      </button>
    </div>
  );
}
