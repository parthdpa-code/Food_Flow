require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "FoodFlow API", timestamp: new Date().toISOString() });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/food", require("./routes/foodRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

const PORT = Number(process.env.PORT) || 5001;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`FoodFlow API running on http://localhost:${PORT}`));
  } catch (error) {
    console.error("Could not start FoodFlow API:", error.message);
    process.exit(1);
  }
}

startServer();
