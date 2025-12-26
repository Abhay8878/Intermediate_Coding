const express = require("express");
const cors = require("cors");
const guestRoutes = require("./routes/guests");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/guests", guestRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
