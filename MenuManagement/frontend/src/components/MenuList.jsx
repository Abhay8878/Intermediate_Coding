import React from "react";
import { deleteMenu } from "../api";


export default function MenuList({ menu, refresh }) {
  return (
    <div className="menu-list">
  {menu.map(item => (
    <div className="card" key={item.id}>
      <h4>{item.name}</h4>
      <p>{item.category}</p>
      <p>₹{item.price}</p>
      <button onClick={() => { deleteMenu(item.id); refresh(); }}>
        Delete
      </button>
    </div>
  ))}
</div>
  );
}
