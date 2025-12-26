import express from "express";
import cors from "cors";
import feedbackRoutes from "./routes/feedbackRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/feedback", feedbackRoutes);

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
