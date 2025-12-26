import { Router } from "express";
import { db } from "../db";

const router = Router();

// Create feedback
router.post("/", async (req, res) => {
  try {
    const { name, comment, rating, service } = req.body;

    const [result] = await db.execute(
      "INSERT INTO feedbacks (name, comment, rating, service) VALUES (?, ?, ?, ?)",
      [name, comment, rating, service]
    );

    res.status(201).json({ id: (result as any).insertId, name, comment, rating, service });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// Get all feedbacks + average per service
router.get("/", async (_, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM feedbacks ORDER BY id DESC"
    );
    const feedbacks = rows as any[];

    // Calculate average rating per service
    const serviceMap: { [key: string]: { sum: number; count: number } } = {};
    feedbacks.forEach((f) => {
      if (!serviceMap[f.service]) {
        serviceMap[f.service] = { sum: 0, count: 0 };
      }
      serviceMap[f.service].sum += f.rating;
      serviceMap[f.service].count += 1;
    });

    const averageRatings: { [key: string]: number } = {};
    for (const key in serviceMap) {
      averageRatings[key] = +(serviceMap[key].sum / serviceMap[key].count).toFixed(1);
    }

    res.json({ feedbacks, averageRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

export default router;
