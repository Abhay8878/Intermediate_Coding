import React from "react";
import GuestCard from "./GuestCard";

export default function GuestList({ guests, onCheckout }) {
  return (
    <div className="list">
      {guests.map((guest) => (
        <GuestCard
          key={guest.id}   
          guest={guest}
          onCheckout={onCheckout}
        />
      ))}
    </div>
  );
}
