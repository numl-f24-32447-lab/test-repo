import express from "express";
import dotenv from "dotenv";
import AppDataSource from "./config/data-source.js";
import itemRoutes from "../routes/itemRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/items", itemRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", database: AppDataSource.isInitialized ? "connected" : "disconnected" });
});

try {
  await AppDataSource.initialize();
  console.log("Database connected successfully");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
} catch (error) {
  console.error("Database connection failed:", error);
  process.exitCode = 1;
}