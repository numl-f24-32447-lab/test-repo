import express from "express";
import AppDataSource from "../src/config/data-source.js";
import { Item } from "../entity/item.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  if (!name) {
    res.status(400).json({ error: "Item name is required" });
    return;
  }

  try {
    const itemRepo = AppDataSource.getRepository(Item);
    const saved = await itemRepo.save(itemRepo.create({ name }));
    res.status(201).json(saved);
  } catch (error) {
    console.error("Failed to create item:", error);
    res.status(500).json({ error: "Failed to create item" });
  }
});

router.get("/", async (req, res) => {
  try {
    const items = await AppDataSource.getRepository(Item).find();
    res.json(items);
  } catch (error) {
    console.error("Failed to fetch items:", error);
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

export default router;