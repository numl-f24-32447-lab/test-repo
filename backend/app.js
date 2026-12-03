import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { AppDataSource } from "./data-source.js";
import itemRoutes from "./routes/itemRoutes.js";

import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/items", itemRoutes);

AppDataSource.initialize()
.then(() => console.log("DB connected"))
.catch(err => console.log(err));