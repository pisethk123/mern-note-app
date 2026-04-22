import express from "express";
import "dotenv/config";
import "./configs/database.ts";
import noteRoutes from "./routes/noteRoutes.ts";
import cors from "cors";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_ORIGIN }));
app.use(express.json());

app.use("/api/notes", noteRoutes);

app.listen(port, () => console.log("Server is running on port " + port));
