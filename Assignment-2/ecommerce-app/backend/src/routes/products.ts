import { Router } from "express";
import { z } from "zod";
import { isValidObjectId } from "mongoose";
import { Product } from "../models/Product";
import { authRequired } from "../middleware/auth";

export const productRouter = Router();

const productSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().min(1).max(1000),
  price: z.number().finite().nonnegative(),
  category: z.string().trim().min(1).max(50),
  stock: z.number().int().nonnegative(),
  imageUrl: z.string().trim().url().max(2000),
});

productRouter.get("/", async (_req, res, next) => {
  try {
    res.json({ data: await Product.find().sort({ createdAt: -1 }).lean() });
  } catch (error) { next(error); }
});

productRouter.get("/:id", async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "Invalid resource ID" });
    const product = await Product.findById(req.params.id).lean();
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json({ data: product });
  } catch (error) { next(error); }
});

productRouter.post("/", authRequired, async (req, res, next) => {
  try {
    const product = await Product.create(productSchema.parse(req.body));
    res.status(201).json({ data: product });
  } catch (error) { next(error); }
});
