import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import routes from "./routes/index.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// DB connection
connectDB();

// Routes
app.use("/api/v1", routes);

// Test route (optional)
app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;