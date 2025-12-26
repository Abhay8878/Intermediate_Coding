import React, { useEffect, useState } from "react";
import MenuForm from "./components/MenuForm";
import MenuList from "./components/MenuList";
import { getMenu } from "./api";
import "./App.css"

function App() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    getMenu().then(setMenu);
  }, []);

  return (
    <div className="container">
      <h1>Restaurant Menu Management</h1>
      <MenuForm refresh={() => getMenu().then(setMenu)} />
      <MenuList menu={menu} refresh={() => getMenu().then(setMenu)} />
    </div>
  );
}

export default App;
