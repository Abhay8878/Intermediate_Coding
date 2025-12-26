const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "Abhay@1234", // your MySQL password
  database: "hotelDB"
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL:", err);
    return;
  }
  console.log("✅ Connected to MySQL database");
});

// API endpoint with filters and pagination
app.get("/api/rooms", (req, res) => {
  let { type, available, page = 1, limit = 4 } = req.query;
  page = Number(page);
  limit = Number(limit);
  const offset = (page - 1) * limit;

  // Build SQL query 
  let sql = "SELECT * FROM rooms WHERE 1=1";
  const params = [];

  if (type) {
    sql += " AND type = ?";
    params.push(type);
  }

  if (available !== undefined && available !== "") {
    sql += " AND available = ?";
    params.push(available === "true" ? 1 : 0);
  }

  // Count total
  const countSql = "SELECT COUNT(*) AS total FROM (" + sql + ") AS countTable";

  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ error: err });
    const total = countResult[0].total;

    // Add pagination
    sql += " LIMIT ? OFFSET ?";
    params.push(limit, offset);

    db.query(sql, params, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ total, rooms: results });
    });
  });
});

app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
