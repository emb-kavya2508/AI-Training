import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { productRouter } from "./routes/products";
import { userRouter } from "./routes/users";
import { orderRouter } from "./routes/orders";
import { errorHandler } from "./middleware/error";

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/products", productRouter);
app.use("/api/users", userRouter);
app.use("/api/orders", orderRouter);
app.use(errorHandler);
