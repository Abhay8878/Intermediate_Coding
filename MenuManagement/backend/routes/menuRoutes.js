const express = require("express");
const router = express.Router();
const db = require("../config/db");
const auth = require("../middleware/auth");

/* GET all menu items */
router.get("/", (req, res) => {
  db.query("SELECT * FROM menu", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

/* ADD menu item */
router.post("/", auth, (req, res) => {
  const { name, category, price } = req.body;

  const sql = "INSERT INTO menu (name, category, price) VALUES (?, ?, ?)";
  db.query(sql, [name, category, price], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ id: result.insertId, name, category, price });
  });
});

/* DELETE menu item */
router.delete("/:id", auth, (req, res) => {
  const sql = "DELETE FROM menu WHERE id = ?";
  db.query(sql, [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Item deleted" });
  });
});

module.exports = router;
