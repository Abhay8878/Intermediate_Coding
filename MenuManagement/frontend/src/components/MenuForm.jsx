import React, { useState } from "react";
import { addMenu } from "../api";

export default function MenuForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addMenu(form);
    setForm({ name: "", category: "", price: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Menu Item</h3>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Category" onChange={e => setForm({ ...form, category: e.target.value })} />
      <input placeholder="Price" type="number" onChange={e => setForm({ ...form, price: e.target.value })} />
      <button>Add</button>
    </form>
  );
}
