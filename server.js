import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import connectionDB from "./config/db.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

app.use(express.json());

connectionDB();

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the Assignment 4 API");
});

app.use(errorHandler);

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});