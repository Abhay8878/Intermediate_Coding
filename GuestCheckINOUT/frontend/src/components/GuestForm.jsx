import React, { useState } from "react";

export default function GuestForm({ onAdd }) {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    onAdd({ name, room });
    setName("");
    setRoom("");
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Guest Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Room Number"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
        required
      />
      <button type="submit">Check In</button>
    </form>
  );
}
