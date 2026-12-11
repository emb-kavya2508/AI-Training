import { Router } from "express";
import { isValidObjectId, startSession, Types } from "mongoose";
import { z } from "zod";
import { authRequired, AuthRequest } from "../middleware/auth";
import { Product } from "../models/Product";
import { Order } from "../models/Order";

export const orderRouter = Router();

const orderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().refine(isValidObjectId, "Invalid product ID"),
    quantity: z.number().int().positive(),
  })).min(1),
});

orderRouter.post("/", authRequired, async (req: AuthRequest, res, next) => {
  const session = await startSession();
  try {
    const input = orderSchema.parse(req.body);
    const order = await session.withTransaction(async () => {
      const items: Array<{ productId: string; quantity: number; unitPrice: number }> = [];
      let totalAmount = 0;

      for (const item of input.items) {
        const product = await Product.findOneAndUpdate(
          { _id: item.productId, stock: { $gte: item.quantity } },
          { $inc: { stock: -item.quantity } },
          { new: true, session }
        );
        if (!product) {
          const existing = await Product.findById(item.productId).session(session);
          if (!existing) {
            const error: any = new Error("Product not found");
            error.status = 404;
            throw error;
          }
          const error: any = new Error(`Insufficient stock for ${existing.name}`);
          error.status = 400;
          throw error;
        }
        items.push({ productId: product._id.toString(), quantity: item.quantity, unitPrice: product.price });
        totalAmount += product.price * item.quantity;
      }

      const [created] = await Order.create([{ userId: req.userId, items, totalAmount, status: "confirmed" }], { session });
      return created;
    });
    res.status(201).json({ data: order });
  } catch (error) { next(error); }
  finally { await session.endSession(); }
});

orderRouter.get("/:id", authRequired, async (req: AuthRequest, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "Invalid resource ID" });
    const order = await Order.findById(req.params.id).lean<{ userId: Types.ObjectId } & Record<string, unknown>>();
    if (!order) return res.status(404).json({ error: "Order not found" });
    if (order.userId.toString() !== req.userId) return res.status(403).json({ error: "You cannot access another user's order" });
    res.json({ data: order });
  } catch (error) { next(error); }
});
