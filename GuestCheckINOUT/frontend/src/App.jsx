
import './App.css'
import React, { useEffect, useState } from "react";
import GuestForm from "./components/GuestForm";
import GuestList from "./components/GuestList";

function App() {
  const [guests, setGuests] = useState([]);

 

 useEffect(() => {
  const fetchGuests = async () => {
    const res = await fetch("http://localhost:5000/guests");
    const data = await res.json();
    setGuests(data);
  };

  fetchGuests();
}, []);


  const addGuest = async (guest) => {
    const res = await fetch("http://localhost:5000/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(guest),
    });
    const newGuest = await res.json();
    setGuests([...guests, newGuest]); 
  };

  const checkoutGuest = async (id) => {
    if (!window.confirm("Are you sure you want to check out this guest?")) return;

    const res = await fetch(`http://localhost:5000/guests/${id}/checkout`, {
      method: "PUT",
    });
    const updated = await res.json();

    setGuests(guests.map(g => (g.id === id ? updated : g)));
  };

  return (
    <div className="container">
      <h1>Guest Check-In / Check-Out</h1>
      <GuestForm onAdd={addGuest} />
      <GuestList guests={guests} onCheckout={checkoutGuest} />
    </div>
  );
}

export default App;

