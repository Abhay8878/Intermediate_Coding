import React from "react";

export default function GuestCard({ guest, onCheckout }) {
  return (
    <div className={`card ${guest.status === "Checked-Out" ? "out" : ""}`}>
      <h3>{guest.name}</h3>
      <p>Room: {guest.room}</p>
      <p>Status: {guest.status}</p>

      {guest.status === "Checked-In" && (
        <button onClick={() => onCheckout(guest.id)}>
          Check Out
        </button>
      )}
    </div>
  );
}
