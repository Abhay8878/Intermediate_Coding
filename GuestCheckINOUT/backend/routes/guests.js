const express = require("express");
const db = require("../db/db");

const router = express.Router();

router.get("/", (req, res) => {
  db.query("SELECT * FROM guests", (err, results) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { name, room } = req.body;

  const sql = "INSERT INTO guests (name, room) VALUES (?, ?)";
  db.query(sql, [name, room], (err, result) => {
    if (err) {
      console.error("INSERT ERROR:", err);
      return res.status(500).json({ error: "Insert failed" });
    }

    res.json({
      id: result.insertId,
      name,
      room,
      status: "Checked-In",
    });
  });
});

router.put("/:id/checkout", (req, res) => {
  db.query(
    "UPDATE guests SET status='Checked-Out', check_out_time=NOW() WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) {
        console.error("UPDATE ERROR:", err);
        return res.status(500).json({ error: "Update failed" });
      }
      res.json({ message: "Checked out successfully" });
    }
  );
});

module.exports = router;
