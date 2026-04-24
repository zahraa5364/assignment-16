import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./modules/auth/auth.controller";
import { globalErrorHandler } from "./common/utils/global_error_handler";

dotenv.config();

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/auth", authRoutes);

app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
